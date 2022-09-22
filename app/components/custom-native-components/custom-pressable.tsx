import React, { ForwardedRef, forwardRef, useRef } from 'react'
import { Animated, GestureResponderEvent, Pressable, PressableProps } from 'react-native'
import Reanimated from 'react-native-reanimated'

export interface CustomPressableProps extends PressableProps {
  debounceDelay?: number
  style?:any
}

export const CustomPressable = forwardRef((props:CustomPressableProps, ref:ForwardedRef<any>) => {

  const {
    onPress,
    debounceDelay = 500,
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

  return (<Pressable ref={ref} onPress={onPress && onPressDebounce} {...rest}/>)
})

export const AnimatedCustomPressable = Animated.createAnimatedComponent(CustomPressable)
export const ReanimatedCustomPressable = Reanimated.createAnimatedComponent(CustomPressable)
