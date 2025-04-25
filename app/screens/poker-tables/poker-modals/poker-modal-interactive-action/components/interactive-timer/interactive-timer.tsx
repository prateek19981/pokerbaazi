import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { styles } from './interactive-timer.styles'
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedProps,
  useAnimatedReaction,
  useSharedValue
} from 'react-native-reanimated'
import Svg, { Circle } from 'react-native-svg'
import { StyleSheet, View } from 'react-native'
import { CustomFastText } from '@components'
import { animateTiming } from '@utils'
import { colors } from '@theme'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

interface InteractiveTimerActionRef {
  start: (duration: number, hide: () => void) => void
  stop: () => void
}

interface InteractiveTimerActionProps {
  isEvCashout?: boolean
}

const CIRCLE_SIZE = 26
const STROKE_WIDTH = 2
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2
const CIRCUMFERENCE = RADIUS * 2 * Math.PI

export const InteractiveTimer = forwardRef((props: InteractiveTimerActionProps, ref: Ref<InteractiveTimerActionRef>) => {
  const { isEvCashout = false } = props

  const progress = useSharedValue(1)
  const [displayTime, setDisplayTime] = React.useState('')
  const [time, setTime] = useState<number>(0)
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * progress.value
  }))

  useAnimatedReaction(
    () => progress.value,
    (currentProgress) => {
      const remainingTime = Math.ceil(time - currentProgress * time)
      runOnJS(setDisplayTime)(remainingTime.toString())
    }
  )

  const start = useRef((duration: number, hide: () => void) => {
    progress.value = 0
    animateTiming(
      progress,
      1,
      {
        duration: duration * 1000,
        easing: Easing.linear
      },
      (finished) => {
        if (finished) {
          hide()
        }
      }
    )
    setTime(duration)
  }).current

  const stop = useRef(() => {
    cancelAnimation(progress)
  }).current

  useImperativeHandle(ref, () => ({ start, stop }))

  return (
    <View style={styles.TimerInnerContainer}>
      <View style={[styles.TimerBackground, { width: CIRCLE_SIZE, height: CIRCLE_SIZE }]} />
      <Svg width={CIRCLE_SIZE} height={CIRCLE_SIZE} style={StyleSheet.absoluteFill}>
        <AnimatedCircle
          cx={CIRCLE_SIZE / 2}
          cy={CIRCLE_SIZE / 2}
          r={RADIUS}
          stroke={isEvCashout ? colors.palette.blue100 : colors.palette.goldFF}
          strokeWidth={STROKE_WIDTH}
          strokeDasharray={`${CIRCUMFERENCE}`}
          animatedProps={animatedProps}
          fill="none"
          strokeLinecap="round"
          transform={`rotate(+270 ${CIRCLE_SIZE / 2} ${CIRCLE_SIZE / 2})`}
        />
      </Svg>
      <CustomFastText style={styles.TimerText}>{displayTime}</CustomFastText>
    </View>
  )
})
