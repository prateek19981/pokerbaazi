import React, { ForwardedRef, forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Animated, { SharedValue, useAnimatedProps, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { AppState, AppStateStatus, TextInput, TextInputProps, View } from 'react-native'
import { styles, TIMING_CUTOFF } from './block-timing.styles'
import { PlayerPoints } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { CustomLottieView, CustomLottieViewRef } from '@components'
import { Device } from '@utils'
import { Lotties } from '@assets'

export interface BlockTimingsProps {
  points: PlayerPoints
  blocksNotInitialized: SharedValue<boolean>,
}

export interface BlockTimingsRef {
  show: (seatId: number, milliseconds: number, callback: (value: number) => void) => Promise<void>
  hide: () => Promise<void>
}

const TIMER_LOTTIE_FRAMERATE = 3
const TIMER_LOTTIE_FRAMES = 60
const TIMER_LOTTIE_SPEED = (TIMER_LOTTIE_FRAMES / TIMER_LOTTIE_FRAMERATE) * 1000

const cutoffStyle = { height: TIMING_CUTOFF }
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

const BlockTimingsComponent = forwardRef((props: BlockTimingsProps, ref: ForwardedRef<BlockTimingsRef>) => {

  const { points, blocksNotInitialized } = props
  const point = points.timings[0]

  const tickCallback = useRef(null)
  const lottieTimerRef = useRef<CustomLottieViewRef>(null)
  const intervalRef = useRef(null)
  const appStateRef = useRef(AppState.currentState)

  const timerText = useSharedValue('', true)
  const visibilityRef = useRef(false)
  const timestampRef = useRef(null)

  const isLock = useRef<boolean>(false)
  const queueRef = useRef<((value: unknown) => void)[]>([])
  const isWait = () => isLock.current ? new Promise((resolve) => queueRef.current.push(resolve)) : Promise.resolve()

  const stopLottieTimer = useRef(() => {
    lottieTimerRef.current?.pause()
    lottieTimerRef.current?.reset()
  }).current

  const updateCallback = useRef((value) => {
    if (tickCallback.current) {
      tickCallback.current(value)
    }
    timerText.value = `0${value}`.slice(-2)
  }).current

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const tickerContainerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: timerText.value ? 1 : 0,
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
      ],
    } : {
      opacity: timerText.value ? 1 : 0,
      translateX: coords.translateX,
      translateY: coords.translateY,
    }
  })

  const textAnimatedProps = useAnimatedProps(() => {
    return { text: timerText.value } as TextInputProps
  })

  const hide = useRef(async () => {
    /**
     * TODO: [MANISH] hide everytime, interval time is not getting to 0
     * and hence not resetting it in some rare scenarios
     * if (!visibilityRef.current) return
     */

    await isWait()

    clearInterval(intervalRef.current)
    intervalRef.current = null

    isLock.current = true

    timestampRef.current = null
    timerText.value = ''
    visibilityRef.current = false
    stopLottieTimer()
    tickCallback.current = null

    queueRef.current.forEach(resolve => resolve(true))
    queueRef.current = []
    isLock.current = false
  }).current

  const show = useRef(async (seatId: number, milliseconds: number, callback: (value: number) => void, isPreflopExtraTimer?: boolean) => {
    /**
     * TODO: [MANISH] check if there are any issues due to this?
     * Events are not in sync in time on disconnection,
     * this intervalReference is not getting reset hence extra timer interval was not being displayed.
     * if (intervalRef.current !== null && point.seatId === seatId) {
     *   return
     * }
     */
    await isWait()

    point.seatId = seatId

    const endingTimestamp = Date.now() + milliseconds
    let timingTextValue = Math.round(Math.max(0, milliseconds) / 1000)

    timerText.value = ''
    timestampRef.current = { start: Date.now(), end: endingTimestamp }
    visibilityRef.current = false
    tickCallback.current = callback

    isLock.current = true

    stopLottieTimer()
    if (appStateRef.current === 'active') {
      lottieTimerRef.current?.play(null, null, TIMER_LOTTIE_SPEED / milliseconds)
    }

    updateCallback(timingTextValue)

    /**
     The work of setInterval in JS is not always consistent and there
     might be dozens of milliseconds delays. Therefore, we want to
     compensate these potential delays, assuming it'll be up to 50 ms.
     **/
    setTimeout(() => {
      clearInterval(intervalRef.current)
      intervalRef.current = setInterval(() => {
        const currentTime = Math.round(Math.max(0, endingTimestamp - Date.now()) / 1000)
        if (timingTextValue !== currentTime) {
          timingTextValue = currentTime
          updateCallback(currentTime)
          if (currentTime === 0) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
            timerText.value = ''
            visibilityRef.current = false
            timestampRef.current = null
          }
        }
      }, 1000)
    }, 50)

    visibilityRef.current = true

    queueRef.current.forEach(resolve => resolve(true))
    queueRef.current = []
    isLock.current = false
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const handleAppStateChange = useRef((nextAppState: AppStateStatus) => {
    const appState = appStateRef.current
    if (appState !== 'active' && nextAppState === 'active' && timestampRef.current !== null && visibilityRef.current) {
      if (timestampRef.current.end > Date.now()) {
        lottieTimerRef.current?.play(null, null, TIMER_LOTTIE_SPEED / (timestampRef.current.end - Date.now()))
      } else {
        hide()
      }
    } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') { // MINIMIZE
      stopLottieTimer()
    }
    appStateRef.current = nextAppState
  }).current

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => subscription.remove()
  }, [])

  return (
    <Animated.View pointerEvents={'none'} style={[styles.Container, tickerContainerStyle]}>
      <View style={[styles.Overflow, cutoffStyle]}>
        <AnimatedTextInput style={styles.AmountTextInput} animatedProps={textAnimatedProps} editable={false} underlineColorAndroid={null}/>
        <CustomLottieView
          style={styles.SpinnerLottie}
          ref={lottieTimerRef}
          source={Lotties.Timer}
          loop={false}
          autoPlay={false}
          resizeMode={'contain'}
        />
      </View>
    </Animated.View>
  )
})

export const BlockTimings = memo(BlockTimingsComponent)
