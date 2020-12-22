import * as React from 'react'
import { FunctionComponent, useEffect, useRef } from 'react'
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

interface InfoButtonProps {
  visible?: boolean
  active?: boolean
  color?: string
  count?: number
  duration?: number,
  blockStyle?: ViewStyle
  borderStyle?: ViewStyle
}

export const Loader: FunctionComponent<InfoButtonProps> = (props) => {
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
          const blockOpacityInterpolationConfig = { inputRange: [i - 1, i, i + 1, i + 2], outputRange: [0, 1, 0.2, 0.2] }
          const borderOpacityInterpolationConfig = { inputRange: [i - 1, i, i + 1, i + 2], outputRange: [0, 1, 1, 1] }
          const scaleInterpolationConfig = { inputRange: [i - 1, i, i + 1, i + 2], outputRange: [1, 1, 0.7, 0.7] }

          const blockOpacity = state.position.interpolate(blockOpacityInterpolationConfig)
          const borderOpacity = state.position.interpolate(borderOpacityInterpolationConfig)
          const scaleY = state.position.interpolate(scaleInterpolationConfig)

          return (
            <Reanimated.View key={`item-${i}`} style={[styles.BorderStyle, borderStyle, { transform: [{ scaleY }], opacity: borderOpacity }]}>
              <Reanimated.View style={[styles.BlockStyle, blockStyle, { opacity: blockOpacity }]} />
            </Reanimated.View>)
        })
      }

    </View>
  )
}
