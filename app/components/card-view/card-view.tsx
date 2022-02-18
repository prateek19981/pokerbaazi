import React, { memo, useRef } from 'react'
import { Animated, View } from 'react-native'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { CardViewProps } from './card-view.props'
import { shadow, makeStyles } from './card-view.styles'
import { useTheme } from '@theme'

const DEFAULT_SPEED = 75

export const RenderCardViewWithAnimation: React.FunctionComponent<CardViewProps> = memo(props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { children, style, disabled, onPress, speed = DEFAULT_SPEED, shadowRatio = 1 } = props

  const animated = useRef(new Animated.Value(1)).current

  const animatedShadow = Animated.multiply(animated, shadowRatio)

  const shadowActive = () => {
    Animated.timing(animated, {
      toValue: 1,
      duration: speed,
      useNativeDriver: false,
    }).start()
  }

  const shadowInActive = () => {
    Animated.timing(animated, {
      toValue: 0,
      duration: speed,
      useNativeDriver: false,
    }).start()
  }
  const translateY = animated.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  })
  return (
    <Animated.View style={[
      styles.Container,
      style,
      disabled ? styles.Disabled : shadow(animatedShadow),
      { transform: [{ translateY }] },
    ]}>
      <CustomTouchableOpacity
        disabled={disabled || !onPress}
        activeOpacity={1}
        onPress={onPress}
        onPressIn={shadowInActive}
        onPressOut={shadowActive}
      >
        {children}
      </CustomTouchableOpacity>
    </Animated.View>
  )
})

const renderCardViewWithTouchable = (children, style, disabled, onPress) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity
      style={[styles.ContainerWithShadow, style]}
      disabled={disabled || !onPress}
      onPress={(onPress)}
    >
      {children}
    </CustomTouchableOpacity>)
}

const renderCardView = (children, style) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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

  const { children, style, disabled, onPress, speed = DEFAULT_SPEED, isShowAnimation, isTouchable } = props

  if (isShowAnimation) {
    return (
      <RenderCardViewWithAnimation
        // children={children}
        style={style}
        disabled={disabled}
        onPress={onPress}
        speed={speed}
        {...props}
      >
        {children}
      </RenderCardViewWithAnimation>)
  }

  if (isTouchable) { return (renderCardViewWithTouchable(children, style, disabled, onPress)) }

  return (renderCardView(children, style))
})
