import React, { ForwardedRef, forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { AppState, AppStateStatus, TextInput, TextInputProps, View } from 'react-native'
import { styles, TIMING_CUTOFF } from './block-timing.styles'
import { PlayerPoints } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { ReanimatedLottieView } from '@components'
import timerLottie from './assets/timer-lottie.json'
import { Device } from '@utils'

export interface BlockTimingsProps {
  points: PlayerPoints
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export interface BlockTimingsRef {
  show: (seatId: number, milliseconds: number, callback: (value: number) => void) => void
  hide: () => void
}

const TIMER_LOTTIE_FRAMERATE = 60
const TIMER_LOTTIE_FRAMES = 60
const TIMER_LOTTIE_SPEED = (TIMER_LOTTIE_FRAMES / TIMER_LOTTIE_FRAMERATE) * 1000
const InitialTimerSpeed = 0

const cutoffStyle = { height: TIMING_CUTOFF }
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

const BlockTimingsComponent = forwardRef((props: BlockTimingsProps, ref: ForwardedRef<BlockTimingsRef>) => {

  const { points, blocksNotInitialized } = props
  const point = points.timings[0]

  const tickCallback = useRef(null)
  const lottieTimerRef = useRef(null)
  const timerSpeed = useSharedValue(InitialTimerSpeed, true)
  const intervalRef = useRef(null)
  const appStateRef = useRef(AppState.currentState)

  const timerText = useSharedValue('', true)
  const visibilityRef = useRef(false)
  const timestampRef = useRef(null)

  const setTimerSpeed = useRef((value) => {
    timerSpeed.value = value
  }).current

  const stopLottieTimer = useRef(() => {
    lottieTimerRef.current?.pause()
    lottieTimerRef.current?.reset()
    setTimerSpeed(0)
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

  const handleAppStateChange = useRef((nextAppState: AppStateStatus) => {
    const appState = appStateRef.current
    if (appState !== 'active' && nextAppState === 'active' && timestampRef.current !== null && visibilityRef.current) {
      if (timestampRef.current.end > Date.now()) {
        setTimerSpeed(TIMER_LOTTIE_SPEED / (timestampRef.current.end - Date.now()))
        lottieTimerRef.current?.play()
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

  const hide = useRef(() => {
    if (!visibilityRef.current) return
    clearInterval(intervalRef.current)
    intervalRef.current = null
    timestampRef.current = null
    timerText.value = ''
    visibilityRef.current = false
    stopLottieTimer()
    tickCallback.current = null
  }).current

  const show = useRef((seatId: number, milliseconds: number, callback: (value: number) => void) => {
    if (intervalRef.current !== null && point.seatId === seatId) {
      return
    }

    point.seatId = seatId

    const endingTimestamp = Date.now() + milliseconds
    let timingTextValue = Math.round(Math.max(0, milliseconds) / 1000)

    timerText.value = ''
    timestampRef.current = { start: Date.now(), end: endingTimestamp }
    visibilityRef.current = false
    tickCallback.current = callback

    stopLottieTimer()
    if (appStateRef.current === 'active') {
      setTimerSpeed(TIMER_LOTTIE_SPEED / milliseconds)
      setTimeout(() => { lottieTimerRef.current?.play() }, 50)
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
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <Animated.View pointerEvents={'none'} style={[styles.Container, tickerContainerStyle]}>
      <View style={[styles.Overflow, cutoffStyle]}>
        <AnimatedTextInput style={styles.AmountTextInput} animatedProps={textAnimatedProps} editable={false} underlineColorAndroid={null}/>
        <ReanimatedLottieView
          style={styles.SpinnerLottie}
          containerStyle={styles.ContainerSpinnerLottie}
          ref={lottieTimerRef}
          source={timerLottie}
          loop={false}
          autoPlay={false}
          resizeMode={'contain'}
          speed={timerSpeed}
        />
      </View>
    </Animated.View>
  )
})

export const BlockTimings = memo(BlockTimingsComponent)
