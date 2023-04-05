import React, { FunctionComponent, memo, useEffect, useRef } from 'react'
import { Animated, Easing, View } from 'react-native'

import { styles } from './progress-bar.styles'
import { ProgressBarProps } from './progress-bar.props'

export const ProgressBar: FunctionComponent<ProgressBarProps> = memo((props) => {
  const {
    width,
    progress,
    style,
    progressStyle,
    duration = 300,
    ...rest
  } = props

  const animatedValue = useRef(new Animated.Value(progress)).current
  const prevValue = useRef(1)

  const translateX = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: [-width, 0],
    extrapolate: 'clamp',
  })

  useEffect(() => {
    const animation = Animated.timing(animatedValue, {
      toValue: progress,
      easing: Easing.inOut(Easing.ease),
      duration,
      useNativeDriver: true,
    })

    animation.start()

    prevValue.current = progress

    return () => animation.stop()
  }, [animatedValue, progress])

  return (
    <View {...rest} style={[styles.Container, style, { width }]}>
      <Animated.View
        style={[
          styles.Progress,
          progressStyle,
          { width, transform: [{ translateX }] },
        ]}/>
    </View>
  )
})
