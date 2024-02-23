import React, { ForwardedRef, forwardRef, memo, useEffect, useImperativeHandle, useRef, MutableRefObject, Ref } from 'react'
import Animated, { useAnimatedProps, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { AppState, AppStateStatus, TextInput, TextInputProps, View } from 'react-native'
import { styles, TIMING_CUTOFF } from './game-timing.styles'
import { UseGamePoints } from '../../import/use-game-points'
import { CustomLottieView, CustomLottieViewRef } from '@components'
import { Device } from '@utils'
import { Lotties } from '@assets'
import { GamePoint } from '../common/common'

const MOVE_DURATION = 250

export interface GameTimingsComponentProps {
  position?: GamePoint
  blocksNotInitialized: Animated.SharedValue<boolean>
}

export interface GameTimingsComponentRef {
  show: (milliseconds: number, callback: (value: number) => void) => Promise<void>
  hide: () => Promise<void>
  timerRunning: () => MutableRefObject<any>
  setPosition: (pos: GamePoint) => void
}

const TIMER_LOTTIE_FRAMERATE = 3
const TIMER_LOTTIE_FRAMES = 60
const TIMER_LOTTIE_SPEED = (TIMER_LOTTIE_FRAMES / TIMER_LOTTIE_FRAMERATE) * 1000

const cutoffStyle = { height: TIMING_CUTOFF }
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const GameTimingsComponent = memo(
  forwardRef((props: GameTimingsComponentProps, ref: ForwardedRef<GameTimingsComponentRef>) => {
    const { position = { x: 0, y: 0 }, blocksNotInitialized } = props
    const tickCallback = useRef(null)
    const lottieTimerRef = useRef<CustomLottieViewRef>(null)
    const intervalRef = useRef(null)
    const appStateRef = useRef(AppState.currentState)
    const visibilityRef = useRef(false)

    const timerText = useSharedValue('', true)
    const positionX = useSharedValue(position.x)
    const positionY = useSharedValue(position.y)
    const timestampRef = useRef(null)

    const isLock = useRef<boolean>(false)
    const queueRef = useRef<((value: unknown) => void)[]>([])
    const isWait = () => (isLock.current ? new Promise((resolve) => queueRef.current.push(resolve)) : Promise.resolve())

    const stopLottieTimer = useRef(() => {
      lottieTimerRef.current?.pause()
      lottieTimerRef.current?.reset()
    }).current

    const updateCallback = useRef((value) => {
      if (tickCallback.current) {
        tickCallback.current(value)
      }

      const timerTextLength = Math.max(`${value}`.length, 2)
      timerText.value = `0${value}`.slice(-timerTextLength)
    }).current

    const tickerContainerStyle = useAnimatedStyle(() => {
      return Device.isIOS || blocksNotInitialized.value
        ? {
            opacity: timerText.value ? 1 : 0,
            transform: [
              { translateX: positionX.value },
              { translateY: positionY.value + (-13 * Device.tableScale) },
              { scale: 0.9 },
            ],
          }
        : {
            opacity: timerText.value ? 1 : 0,
            translateX: positionX.value,
            translateY: positionY.value + (-13 * Device.tableScale),
            scaleX: 0.9,
            scaleY: 0.9,
          }
    })

    const textAnimatedProps = useAnimatedProps(() => {
      return { text: timerText.value } as TextInputProps
    })

    const show = useRef(async (milliseconds: number, callback: (value: number) => void) => {
      /**
       * TODO: [MANISH] check if there are any issues due to this?
       * Events are not in sync in time on disconnection,
       * this intervalReference is not getting reset hence extra timer interval was not being displayed.
       * if (intervalRef.current !== null) {
       *   return
       * }
       */
      await isWait()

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

      queueRef.current.forEach((resolve) => resolve(true))
      queueRef.current = []
      isLock.current = false
    }).current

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

      queueRef.current.forEach((resolve) => resolve(true))
      queueRef.current = []
      isLock.current = false
    }).current

    const timerRunning = () => {
      return intervalRef.current
    }

    const setPosition = (pos: GamePoint) => {
      positionX.value = withTiming(pos.x, { duration: MOVE_DURATION })
      positionY.value = withTiming(pos.y, { duration: MOVE_DURATION })
    }

    useImperativeHandle(ref, () => ({ show, hide, timerRunning, setPosition }))

    const handleAppStateChange = useRef((nextAppState: AppStateStatus) => {
      const appState = appStateRef.current
      if (appState !== 'active' && nextAppState === 'active' && timestampRef.current !== null && visibilityRef.current) {
        if (timestampRef.current.end > Date.now()) {
          lottieTimerRef.current?.play(null, null, TIMER_LOTTIE_SPEED / (timestampRef.current.end - Date.now()))
        } else {
          hide()
        }
      } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') {
        // MINIMIZE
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
          <AnimatedTextInput
            style={styles.AmountTextInput}
            animatedProps={textAnimatedProps}
            editable={false}
            underlineColorAndroid={null}
          />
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
  }),
)
export interface GameTimingsProps {
  ref?: Ref<GameTimingsRef>
  points: UseGamePoints
  blocksNotInitialized: Animated.SharedValue<boolean>
}

export interface GameTimingsRef {
  getByIndex: (seatIndex: number) => GameTimingsComponentRef
  getAll: () => GameTimingsComponentRef[]
  reposition: () => void
}

export const GameTimings = forwardRef((props: GameTimingsProps, ref: Ref<GameTimingsRef>) => {
  const { points, blocksNotInitialized } = props

  const timingRef = useRef<GameTimingsComponentRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => timingRef.current[index],
    getAll: () => [...timingRef.current],
    reposition: () => {
      timingRef.current.forEach((timing, index) => {
        const [position] = points.players[index]
        timing.setPosition(position)
      })
    },
  }))

  return (
    <>
      {points.players.map((seatPoints, seatIndex) => (
        <GameTimingsComponent
          key={`timing-${seatIndex}`}
          ref={(ref) => {
            timingRef.current[seatIndex] = ref
          }}
          position={seatPoints[0]}
          blocksNotInitialized={blocksNotInitialized}
        />
      ))}
    </>
  )
})
