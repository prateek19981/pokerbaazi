import React, { ForwardedRef, forwardRef, useRef } from 'react'
import { Animated, GestureResponderEvent, TouchableOpacity, TouchableOpacityProps } from 'react-native'

import { config } from '@config'

export interface CustomTouchableOpacityProps extends TouchableOpacityProps {
  label?: string
  debounceDelay?: number
  isAnimated?: boolean
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const AnimatedCustomTouchableOpacity = forwardRef((props:CustomTouchableOpacityProps, ref:ForwardedRef<TouchableOpacity>) => {

  const {
    style,
    onPress,
    ...rest
  } = props

  const scale = useRef(new Animated.Value(1)).current

  const onPressIn = useRef(() => {
    Animated.timing(scale, { toValue: 0.95, duration: 100, useNativeDriver: true }).start()
  }).current

  const onPressOut = useRef((event) => {
    Animated.timing(scale, { toValue: 1, duration: 100, useNativeDriver: true }).start(() => onPress(event))
  }).current

  return (
    <AnimatedTouchableOpacity
      ref={ref}
      style={[{ transform: [{ scale }] }, style]}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      {...rest}
    />
  )
})

export const CustomTouchableOpacity = forwardRef((props:CustomTouchableOpacityProps, ref:ForwardedRef<TouchableOpacity>) => {

  const {
    onPress,
    debounceDelay = 500,
    activeOpacity = config.BUTTON_ACTIVE_OPACITY,
    isAnimated = false,
    ...rest
  } = props

  const previousPressedTimestamp = useRef(0)

  const onPressDebounce = (event: GestureResponderEvent) => {
    const buttonPressedTimestamp = Date.now()
    if (buttonPressedTimestamp > previousPressedTimestamp.current + debounceDelay) {
      onPress(event)
    }
    previousPressedTimestamp.current = buttonPressedTimestamp
  }

  if (isAnimated) {
    return (<AnimatedCustomTouchableOpacity ref={ref} activeOpacity={activeOpacity} onPress={onPress && onPressDebounce} {...rest}/>)
  }
  return (<TouchableOpacity ref={ref} activeOpacity={activeOpacity} onPress={onPress && onPressDebounce} {...rest}/>)
})
