import React from 'react'
import { Animated, TouchableOpacity, ViewStyle } from 'react-native'

import styles, { shadow } from './card-view.styles'


const AnimatedTile = Animated.createAnimatedComponent(TouchableOpacity)

export interface Props {
  children: React.ReactNode,
  style?: ViewStyle,
  disabled?: boolean,
  onPress?: () => void,
  speed?: number,
  activeOpacity?: number
}

export const CardView: React.FunctionComponent<Props> = props => {
  const { children, style, disabled, onPress, speed = 25, activeOpacity = 1 } = props
  const animated = new Animated.Value(5)

  const shadowActive = () => {
    Animated.spring(animated, {
      toValue: 1,
      bounciness: 1,
      speed,
      useNativeDriver: true,
    }).start()
  }

  const shadowInActive = () => {
    Animated.spring(animated, {
      toValue: 5,
      bounciness: 1,
      speed,
      useNativeDriver: true,
    }).start()
  }

  return (
    <AnimatedTile
      disabled={disabled || !onPress}
      activeOpacity={activeOpacity}
      onPress={onPress}
      onPressIn={shadowActive}
      onPressOut={shadowInActive}
      style={[
        styles.container,
        disabled ? styles.disabled : shadow(animated),
        style,
      ]}
    >
      {children}
    </AnimatedTile>
  )
}
