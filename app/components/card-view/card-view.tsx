import React, { useRef, memo } from 'react'
import { Animated, View } from 'react-native'
import { CardViewProps } from './card-view.props'
import { styles, shadow } from './card-view.styles'
import { TouchableOpacity } from 'react-native-gesture-handler'

const MIN_ELEVATION = 1
const MAX_ELEVATION = 20
const DEFAULT_SPEED = 75

export const RenderCardViewWithAnimation: React.FunctionComponent<CardViewProps> = memo(props => {
  const { children, style, disabled, onPress, speed = DEFAULT_SPEED, isShowAnimation } = props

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
  const translateY = animated.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 5],
  })
  return (
    <Animated.View style={[
      styles.Container,
      style,
      disabled ? styles.Disabled : shadow(animated),
      {
        transform: [{
          translateY,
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

const renderCardViewWithoutAnimation = (children, style) => {
  return (
    <View style={[
      styles.ContainerWithShadow,
      style,
    ]}>
      {children}
    </View>
  )
}

export const CardView: React.FunctionComponent<CardViewProps> = memo(props => {
  const { children, style, disabled, onPress, speed = DEFAULT_SPEED, isShowAnimation } = props

  if (isShowAnimation) {
    return (
      <RenderCardViewWithAnimation
        children={children}
        style={style}
        disabled={disabled}
        onPress={onPress}
        speed={speed}
      />)
  }
  return (renderCardViewWithoutAnimation(children, style))
})
