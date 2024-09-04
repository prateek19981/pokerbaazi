import React, { JSX, useEffect, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { runOnJS, runOnUI, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'

import { CustomFastText } from '@components'

import { styles } from './fps-counter.styles'

declare const global: {
  frameTimestamps: number[]
  __frameTimestamp: number
}

declare const _WORKLET: boolean

export const FpsCounterStory = (): JSX.Element => {
  const [state, setState] = useState(false)
  const [customFPS, setCustomFPS] = useState('0')
  const x = useSharedValue(0, true)

  useEffect(() => {
    runOnUI(() => {
      'worklet'
      global.frameTimestamps = []
    })()
    x.value = withSpring(state ? 360 : 0)
  }, [state, x])

  const handlePress = (): void => {
    setState((value) => !value)
  }

  const animatedStyle = useAnimatedStyle(() => {
    if (_WORKLET) {
      const now = global.__frameTimestamp
      global.frameTimestamps.push(now)
      if (global.frameTimestamps.length >= 20) {
        const first = global.frameTimestamps.shift() || 0
        const fps = (1000 / (now - first)) * global.frameTimestamps.length
        runOnJS(setCustomFPS)(fps.toFixed(3))
      }
    }

    return {
      transform: [{ rotate: `${x.value}deg` }]
    }
  })

  return (
    <View style={styles.Container}>
      <Reanimated.View
        style={[styles.AnimatedContainer, animatedStyle]}
        onTouchStart={handlePress}
      />
      <CustomFastText style={styles.FPSText}>{`FPS: ${customFPS}`}</CustomFastText>
    </View>
  )
}
