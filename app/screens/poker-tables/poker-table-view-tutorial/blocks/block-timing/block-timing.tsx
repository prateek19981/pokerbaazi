import React, { ForwardedRef, forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { AppState, AppStateStatus, StyleProp, ViewStyle, View } from 'react-native'
import { styles, TIMING_CUTOFF } from './block-timing.styles'
import { FloatingPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view-tutorial.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { CustomLottieView, CustomTextInput } from "@components"
import timerLottie from './assets/timer-lottie.json'
import { Device, animateTiming } from '@utils'

export interface BlockTimingProps {
  point: FloatingPoint
  duration: DURATION_TYPE
  visible?: boolean
  style?: StyleProp<ViewStyle>
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export interface BlockTimingRef {
  show: (animate: boolean, seatId: number, milliseconds: number, callback: (value: number) => void) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
}

const TIMER_LOTTIE_FRAMERATE = 60
const TIMER_LOTTIE_FRAMES = 60
const TIMER_LOTTIE_SPEED = (TIMER_LOTTIE_FRAMES / TIMER_LOTTIE_FRAMERATE) * 1000

const cutoffStyle = { height: TIMING_CUTOFF }

export const BlockTiming = forwardRef((props: BlockTimingProps, ref: ForwardedRef<BlockTimingRef>) => {

  const { point, visible = false, blocksNotInitialized, duration: DURATION } = props

  const tickCallback = useRef(null)
  const timingTextRef = useRef(null)
  const lottieRef = useRef(null)
  const intervalRef = useRef(null)

  // const finishing = useSharedValue(0, true)
  const visibility = useSharedValue(visible ? 1 : 0, true)
  const visibilityRef = useRef(!!visible)
  const timestampRef = useRef(null)

  const isLock = useRef<boolean>(false)
  const queueRef = useRef<((value: unknown) => void)[]>([])
  const isWait = () => isLock.current ? new Promise((resolve) => queueRef.current.push(resolve)) : Promise.resolve()

  const updateCallback = useCallback((value) => {
    timingTextRef.current?.setNativeProps({ text: `0${value}`.slice(-2) })
    tickCallback.current && tickCallback.current(value)
  }, [])

  // Following is causing issues on Android 7.x
  // const cutoffStyle = useAnimatedStyle(() => ({
  //   height: finishing.value ? TIMING_HEIGHT : TIMING_CUTOFF,
  // }))

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
  const params = point.params
  const seatShiftActual = point.seatShiftActual
  const seatShiftTarget = point.seatShiftTarget
  const seatShiftTimeline = point.seatShiftTimeline
  const spreadingTimeline = point.spreadingTimeline

  const tickerContainerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      params.value,
      seatShiftActual,
      seatShiftTarget,
      seatShiftTimeline,
      spreadingTimeline,
    )

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibility.value,
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        // { scale: 1 + finishing.value * (1 - visibility.value) },
      ],
    } : {
      opacity: visibility.value,
      translateX: coords.translateX,
      translateY: coords.translateY,
      // scaleX: 1 + finishing.value * (1 - visibility.value),
      // scaleY: 1 + finishing.value * (1 - visibility.value),
    }
  })

  const handleAppStateChange = useCallback(async (nextAppState: AppStateStatus) => {
    if (nextAppState === 'active' && timestampRef.current !== null) {
      const progress = Math.min(1, Math.max(0, Date.now() - timestampRef.current.start) / Math.max(0, timestampRef.current.end - timestampRef.current.start))
      lottieRef.current?.setNativeProps({ progress })
      lottieRef.current?.play()
    }
  }, [])

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => subscription.remove()
  }, [])

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, seatId: number, milliseconds: number, callback: (value: number) => void) => {

      if (intervalRef.current !== null && point.seatId === seatId)
        return

      await isWait()

      point.seatId = seatId

      const endingTimestamp = Date.now() + milliseconds
      let timingTextValue = Math.round(Math.max(0, milliseconds) / 1000)

      // finishing.value = 0
      visibility.value = 0
      timestampRef.current = { start: Date.now(), end: endingTimestamp }
      visibilityRef.current = false
      tickCallback.current = callback

      isLock.current = true

      lottieRef.current?.pause()
      lottieRef.current?.reset()
      lottieRef.current?.setNativeProps({ speed: TIMER_LOTTIE_SPEED / milliseconds })

      // setTimeout is required to:
      // 1) Fix non-playing lotties bug
      // 2) Delay lottie playback
      // 3) Sync lottie with text
      setTimeout(() => { lottieRef.current?.play() }, 50)

      updateCallback(timingTextValue)

      // The work of setIntrval in JS is not always consistent and there
      // might be dozens of milliseconds delays. Therefore, we want to
      // compensate these potential delays, assuming it'll be up to 50 ms.
      setTimeout(() => {

        clearInterval(intervalRef.current)

        intervalRef.current = setInterval(async () => {
          const currentTime = Math.round(Math.max(0, endingTimestamp - Date.now()) / 1000)

          if (timingTextValue !== currentTime) {

            timingTextValue = currentTime
            updateCallback(currentTime)

            if (currentTime === 0) {
              clearInterval(intervalRef.current)
              intervalRef.current = null
              // finishing.value = 1
              await animateTiming(visibility, 0, { duration: DURATION.TIMING_HIDE })
              visibilityRef.current = false
              // finishing.value = 0
              timestampRef.current = null
            }
          }

        }, 1000)

      }, 50)

      await animateTiming(visibility, 1, animate && { duration: DURATION.TIMING_SHOW })
      visibilityRef.current = true

      queueRef.current.forEach(resolve => resolve(true))
      queueRef.current = []
      isLock.current = false

    },

    hide: async (animate = true) => {
      if (!visibilityRef.current) return

      await isWait()

      clearInterval(intervalRef.current)
      intervalRef.current = null

      isLock.current = true
      // finishing.value = 0
      timestampRef.current = null
      lottieRef.current?.pause()

      // const finished = await animateTiming(visibility, 0, animate && { duration: DURATION.TIMING_HIDE })
      visibility.value = 0

      // if (finished) {
      visibilityRef.current = false
      lottieRef.current?.reset()
      lottieRef.current?.setNativeProps({ sourceJson: null })
      tickCallback.current = null
      // }

      queueRef.current.forEach(resolve => resolve(true))
      queueRef.current = []
      isLock.current = false

    },

    reset: async (animate = true) => {
      if (!visibilityRef.current) return

      await isWait()

      clearInterval(intervalRef.current)
      intervalRef.current = null

      isLock.current = true
      // finishing.value = 0
      timestampRef.current = null
      lottieRef.current?.pause()

      const finished = await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })

      if (finished) {
        visibilityRef.current = false
        lottieRef.current?.reset()
        lottieRef.current?.setNativeProps({ sourceJson: null })
        tickCallback.current = null
      }

      queueRef.current.forEach(resolve => resolve(true))
      queueRef.current = []
      isLock.current = false

    },

  }))

  return (
    <Animated.View pointerEvents={'none'} style={[styles.Container, tickerContainerStyle]}>
      <View style={[styles.Overflow, cutoffStyle]}>
        <CustomTextInput ref={timingTextRef} style={styles.AmountTextInput} editable={false} underlineColorAndroid={null}/>
        <CustomLottieView
            style={styles.SpinnerLottie}
            containerStyle={styles.ContainerSpinnerLottie}
            ref={lottieRef}
            source={timerLottie}
            loop={false}
            autoPlay={false}
            resizeMode={'contain'}
          />
      </View>
    </Animated.View>
  )

})

export interface BlockTimingsProps {
  ref?: Ref<BlockTimingsRef>,
  duration: DURATION_TYPE,
  points: PlayerPoints
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export interface BlockTimingsRef {
  getByIndex: () => BlockTimingRef
}

export const BlockTimings = forwardRef((props: BlockTimingsProps, ref: Ref<BlockTimingsRef>) => {

  const { points, blocksNotInitialized, duration } = props

  const timingRef = useRef<BlockTimingRef>()

  useImperativeHandle(ref, () => ({
    getByIndex: () => timingRef.current
  }))

  return (
    <>
      {points.timings.map((point, index) => (
        <BlockTiming key={`timing-${index}`} ref={timingRef} point={point} duration={duration} blocksNotInitialized={blocksNotInitialized}/>
      ))}
    </>
  )

})
