import React, { forwardRef, Ref, useRef } from 'react'
import { GestureResponderEvent, StyleProp, TouchableOpacity, TouchableOpacityProps, TouchableWithoutFeedback, ViewStyle } from 'react-native'

import { config } from '@config'

export interface CustomTouchableOpacityProps extends TouchableOpacityProps {
  label?: string
  debounceDelay?: number
  style?: StyleProp<ViewStyle>
  withoutFeedback?: boolean
}

export const CustomTouchableOpacity = forwardRef((props: CustomTouchableOpacityProps, ref: Ref<TouchableOpacity>) => {

  const {
    onPress,
    debounceDelay = 500,
    activeOpacity = config.BUTTON_ACTIVE_OPACITY,
    withoutFeedback = false,
    ...rest
  } = props

  const previousPressedTimestamp = useRef(0)

  const onPressDebounce = (event: GestureResponderEvent) => {
    const buttonPressedTimestamp = Date.now()
    if (buttonPressedTimestamp > previousPressedTimestamp.current + debounceDelay) {
      onPress?.(event)
    }
    previousPressedTimestamp.current = buttonPressedTimestamp
  }

  if (withoutFeedback) {
    return (<TouchableWithoutFeedback ref={ref} onPress={onPress && onPressDebounce} {...rest}/>)
  }

  return (<TouchableOpacity ref={ref} activeOpacity={activeOpacity} onPress={onPress && onPressDebounce} {...rest}/>)
})
