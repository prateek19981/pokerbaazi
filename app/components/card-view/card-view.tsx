import React, { useRef, memo } from 'react'
import { Animated } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { CardViewProps } from './card-view.props'
import { styles, shadow } from './card-view.styles'

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const MIN_ELEVATION = 1
const MAX_ELEVATION = 20
const DEFAULT_SPEED = 75

export const CardView: React.FunctionComponent<CardViewProps> = memo(props => {
  const { children, style, disabled, onPress, speed = DEFAULT_SPEED } = props

  const animated = useRef(new Animated.Value(1)).current

  const shadowActive = () => {
    Animated.timing(animated, {
      toValue: 1,
      duration: speed,
      useNativeDriver: true,
    }).start()
  }

  const shadowInActive = () => {
    Animated.timing(animated, {
      toValue: 0,
      duration: speed,
      useNativeDriver: true,
    }).start()
  }

  return (
    <AnimatedTouchableOpacity
      disabled={disabled || !onPress}
      activeOpacity={1}
      onPress={onPress}
      onPressIn={shadowActive}
      onPressOut={shadowInActive}
      style={[
        styles.Container,
        style,
        disabled ? styles.Disabled : shadow(animated),
        {
          transform: [{
            translateY: Animated.multiply(animated, 5)
          }],
        },
      ]}
    >
      {children}
    </AnimatedTouchableOpacity>
  )
})
