import * as React from 'react'
import { useEffect, useRef, useImperativeHandle, forwardRef, ForwardedRef } from 'react'
import { Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import { styles } from './loader.style'
import Reanimated, {
  Clock,
  Value,
  Easing,
  block,
  debug,
  startClock,
  set,
  stopClock,
  cond, timing,
} from 'react-native-reanimated'

interface LoaderProps {
  visible?: boolean
  active?: boolean
  color?: string
  count?: number
  duration?: number
  blockStyle?: ViewStyle
  borderStyle?: ViewStyle
}

interface LoaderRef {
  start: () => void
  stop: () => void
}

export const Loader = forwardRef((props: LoaderProps, ref: ForwardedRef<LoaderRef>) => {
  const {
    visible = true,
    active = true,
    count = 5,
    duration = 1000,
    blockStyle,
    borderStyle,
  } = props

  const clock = useRef(new Clock()).current
  const activeAnimation = new Value(active && visible ? 1 : 0)

  const start = useRef(() => {
    activeAnimation.setValue(1)
  }).current

  const stop = useRef(() => {
    activeAnimation.setValue(0)
  }).current

  useImperativeHandle(ref, () => ({ start, stop }))

  const state = {
    finished: new Value(0),
    position: new Value(0),
    time: new Value(0),
    frameTime: new Value(0),
  }

  const config = {
    duration: new Value(duration),
    toValue: new Value(count),
    easing: Easing.inOut(Easing.linear),
  }

  return (
    <View style={styles.LoaderContainer}>
      <Reanimated.Code
        exec ={
          block([
            cond(activeAnimation, [
              startClock(clock),
              timing(clock, state, config),
              cond(state.finished, [
                stopClock(clock),

                // set flag ready to be restarted
                set(state.finished, 0),
                set(state.position, 0),
                set(state.time, 0),
                set(state.frameTime, 0),

                // and we restart
                startClock(clock),
              ]),

              state.position,
            ],
            [stopClock(clock)]),
          ])
        }
      />
      {
        new Array(count).fill(0).map((_, i) => {
          const opacityInterpolationConfig = {
            inputRange: [i - 2, i - 1, i, i + 1, i + 2],
            outputRange: [0.2, 0.2, 1, 0.2, 0.2],
          }
          const scaleInterpolationConfig = {
            inputRange: [i - 3, i - 2, i - 1, i, i + 1, i + 2, i + 3],
            outputRange: [0.6, 0.6, 0.8, 1, 0.8, 0.6, 0.6]
          }

          const opacity = state.position.interpolate(opacityInterpolationConfig)
          const scaleY = state.position.interpolate(scaleInterpolationConfig)

          return (
            <Reanimated.View key={`item-${i}`} style={[styles.BorderStyle, borderStyle, { transform: [{ scaleY }] }]}>
              <Reanimated.View style={[styles.BlockStyle, blockStyle, { opacity }]} />
            </Reanimated.View>)
        })
      }

    </View>
  )
})
