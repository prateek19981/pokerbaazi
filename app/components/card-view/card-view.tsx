import React, { useRef } from 'react'
import { Animated, TouchableOpacity, ViewStyle } from 'react-native'

import styles, { shadow } from './card-view.styles'

const AnimatedTile = Animated.createAnimatedComponent(TouchableOpacity)

export interface Props {
  children: React.ReactNode,
  style?: ViewStyle | ViewStyle[],
  disabled?: boolean,
  onPress?: () => void,
  speed?: number
}

export const CardView: React.FunctionComponent<Props> = props => {
  const { children, style, disabled, onPress, speed = 25 } = props

  const animated = useRef(new Animated.Value(5)).current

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
      activeOpacity={1}
      onPress={onPress}
      onPressIn={shadowActive}
      onPressOut={shadowInActive}
      style={[
        styles.container,
        style,
        disabled ? styles.disabled : shadow(animated),
      ]}
    >
      {children}
    </AnimatedTile>
  )
}
