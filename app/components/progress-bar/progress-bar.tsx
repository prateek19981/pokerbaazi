import React, { FunctionComponent, useRef, useEffect, useMemo } from 'react'
import { StyleProp, ViewStyle, Animated, View, Easing } from 'react-native'

import { styles } from './progress-bar.styles'

interface ProgressBarProps {
  width: number
  progress: number
  progressStyle?: StyleProp<ViewStyle>
  style?: StyleProp<ViewStyle>
}

export const ProgressBar: FunctionComponent<ProgressBarProps> = (props) => {
  const {
    width,
    style,
    progressStyle,
    progress,
    ...rest
  } = props

  const animatedValue = useRef(new Animated.Value(progress)).current
  const prevValue = useRef(1)

  const translateX = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: [-width, 0],
    extrapolate: 'clamp'
  })

  useEffect(() => {
    const animation = Animated.timing(animatedValue, {
      toValue: progress,
      easing: Easing.inOut(Easing.ease),
      duration: 300,
      useNativeDriver: true
    })

    animation.start()

    prevValue.current = progress

    return () => animation.stop()
  }, [progress])

  return useMemo(() => (
    <View {...rest} style={[styles.Wrapper, style, { width }]}>
      <Animated.View
        style={[
          styles.Progress,
          progressStyle,
          { width, transform: [{ translateX }] }
        ]} />
    </View>
  ), [width, progressStyle, style])
}
