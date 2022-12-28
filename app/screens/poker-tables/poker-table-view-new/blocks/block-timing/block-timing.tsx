import React, { ComponentClass, ForwardedRef, forwardRef, Ref, useCallback, useImperativeHandle, useRef } from 'react'
import Animated, { Easing, runOnJS, runOnUI, useAnimatedProps, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { StyleProp, TextInput, TextInputProps, ViewStyle } from 'react-native'
import { styles, TIMING_CUTOFF, TIMING_HEIGHT } from './block-timing.styles'
import { animateTiming } from '../common/common'
import { FloatingPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { CustomLottieView } from '@components'
import timerLottie from './assets/timer-lottie.json'
import { Device } from '@baazi-games/rn-utils-device'

export interface BlockTimingProps {
  point: FloatingPoint
  duration: DURATION_TYPE
  visible?: boolean
  style?: StyleProp<ViewStyle>
}

export interface BlockTimingRef {
  show: (animate: boolean, seatId: number, milliseconds: number, callback: (value: number) => void) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
}

const TIMER_LOTTIE_FRAMERATE = 60
const TIMER_LOTTIE_FRAMES = 60
const TIMER_LOTTIE_SPEED = (TIMER_LOTTIE_FRAMES / TIMER_LOTTIE_FRAMERATE) * 1000

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput as ComponentClass<TextInputProps, unknown>)

export const BlockTiming = forwardRef((props: BlockTimingProps, ref: ForwardedRef<BlockTimingRef>) => {

  const { point, visible = false, duration: DURATION } = props

  const tickCallback = useRef(null)
  const lottieRef = useRef(null)
  const intervalRef = useRef(null)

  const spinningText = useSharedValue(null)
  const finishing = useSharedValue(0)
  const visibility = useSharedValue(visible ? 1 : 0)

  const isLock = useRef<boolean>(false)
  const queueRef = useRef<((value: unknown) => void)[]>([])
  const isWait = () => isLock.current ? new Promise((resolve) => queueRef.current.push(resolve)) : Promise.resolve()

  const updateCallback = useCallback((value) => {
    tickCallback.current && tickCallback.current(value)
  }, [])

  const textLabelProps = useAnimatedProps(() => {
    return { text: `0${spinningText.value}`.slice(-2) } as TextInputProps
  })

  const cutoffStyle = useAnimatedStyle(() => ({
    height: finishing.value ? TIMING_HEIGHT : TIMING_CUTOFF,
  }))

  const tickerContainerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )

    return Device.isIOS ? {
      opacity: visibility.value,
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { scale: 1 + finishing.value * (1 - visibility.value) },
      ],
    } : {
      opacity: visibility.value,
      translateX: coords.translateX,
      translateY: coords.translateY,
      scaleX: 1 + finishing.value * (1 - visibility.value),
      scaleY: 1 + finishing.value * (1 - visibility.value),
    }
  })

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, seatId: number, milliseconds: number, callback: (value: number) => void) => {

      if (intervalRef.current !== null && point.seatId === seatId)
        return

      await isWait()

      point.seatId = seatId

      spinningText.value = Math.floor(Math.max(0, milliseconds - 10) / 1000)
      finishing.value = 0
      visibility.value = 0
      tickCallback.current = callback

      lottieRef.current?.pause()
      lottieRef.current?.reset()
      lottieRef.current?.setNativeProps({
        sourceJson: JSON.stringify(timerLottie),
        speed: TIMER_LOTTIE_SPEED / milliseconds
      })

      const endingTimestamp = Date.now() + milliseconds

      setTimeout(() => {

        // Make a 50 ms delay after setNativeProps and before starting the playback.
        // Hopefully, this will resolve issues with non-starting lottie animation.
        lottieRef.current?.play()

        intervalRef.current = setInterval(async () => {
          const currentTime = Math.floor(Math.max(0, endingTimestamp - Date.now()) / 1000)

          if (spinningText.value !== currentTime) {
            spinningText.value = currentTime
            updateCallback(currentTime)

            if (currentTime === 0) {
              clearInterval(intervalRef.current)
              intervalRef.current = null
              finishing.value = 1
              await animateTiming(visibility, 0, { duration: DURATION.TIMING_HIDE })
              finishing.value = 0
            }
          }

        }, 1000)

      }, 50)

      await animateTiming(visibility, 1, animate && { duration: DURATION.TIMING_SHOW })

    },

    hide: async (animate = true) => {
      if (!visibility.value) return

      await isWait()

      clearInterval(intervalRef.current)
      intervalRef.current = null

      isLock.current = true
      finishing.value = 0
      lottieRef.current?.pause()

      const finished = await animateTiming(visibility, 0, animate && { duration: DURATION.TIMING_HIDE })

      if (finished) {
        lottieRef.current?.reset()
        lottieRef.current?.setNativeProps({ sourceJson: null })
        tickCallback.current = null
      }

      queueRef.current.forEach(resolve => resolve(true))
      queueRef.current = []
      isLock.current = false

    },

    reset: async (animate = true) => {
      if (!visibility.value) return

      await isWait()

      clearInterval(intervalRef.current)
      intervalRef.current = null

      isLock.current = true
      finishing.value = 0
      lottieRef.current?.pause()

      const finished = await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })

      if (finished) {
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
    <>
      <Animated.View pointerEvents={'none'} style={[styles.Container, tickerContainerStyle]}>
        <Animated.View style={[styles.Overflow, cutoffStyle]}>
          <AnimatedTextInput style={styles.AmountTextInput} animatedProps={textLabelProps} editable={false} underlineColorAndroid={null}/>
          <CustomLottieView
              style={styles.SpinnerLottie}
              containerStyle={styles.ContainerSpinnerLottie}
              ref={lottieRef}
              source={undefined}
              loop={false}
              autoPlay={false}
              resizeMode={'contain'}
              // onAnimationFinish={() => console.log('BlockTiming: Lottie-Finish')}
            />
        </Animated.View>
      </Animated.View>
    </>
  )

})

export interface BlockTimingsProps {
  ref?: Ref<BlockTimingsRef>,
  duration: DURATION_TYPE,
  points: PlayerPoints
}

export interface BlockTimingsRef {
  getByIndex: () => BlockTimingRef
}

export const BlockTimings = forwardRef((props: BlockTimingsProps, ref: Ref<BlockTimingsRef>) => {

  const { points, duration } = props

  const timingRef = useRef<BlockTimingRef>()

  useImperativeHandle(ref, () => ({
    getByIndex: () => timingRef.current
  }))

  return (
    <>
      {points.timings.map((point, index) => (
        <BlockTiming key={`timing-${index}`} ref={timingRef} point={point} duration={duration}/>
      ))}
    </>
  )

})
