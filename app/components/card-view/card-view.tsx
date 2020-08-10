import React, { useRef, memo } from 'react'
import { Animated, View } from 'react-native'
import { CardViewProps } from './card-view.props'
import { styles, shadow } from './card-view.styles'
import { TouchableOpacity } from 'react-native-gesture-handler'

const MIN_ELEVATION = 1
const MAX_ELEVATION = 20
const DEFAULT_SPEED = 75

export const CardView: React.FunctionComponent<CardViewProps> = memo(props => {
  const { children, style, disabled, onPress, speed = DEFAULT_SPEED } = props

  const animated = useRef(new Animated.Value(0)).current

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
    <Animated.View style={[
      styles.Container,
      style,
      disabled ? styles.Disabled : shadow(animated),
      {
        transform: [{
          translateY: Animated.multiply(animated, -5)
        }],
      },
    ]}>
      <TouchableOpacity
        disabled={disabled || !onPress}
        activeOpacity={1}
        onPress={(onPress)}
        onPressIn={shadowActive}
        onPressOut={shadowInActive}
      >
        {children}
      </TouchableOpacity>
    </Animated.View>

  )
})
