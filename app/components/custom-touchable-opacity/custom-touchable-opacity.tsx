import React, { ForwardedRef, forwardRef, useRef } from 'react'
import { GestureResponderEvent, TouchableOpacity } from 'react-native'

import { config } from '@config'

import { CustomTouchableOpacityProps } from './custom-touchable-opacity.props'

export const CustomTouchableOpacity = forwardRef((props:CustomTouchableOpacityProps, ref:ForwardedRef<TouchableOpacity>) => {

  const {
    onPress,
    debounceDelay = 500,
    activeOpacity = config.BUTTON_ACTIVE_OPACITY,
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

  return (<TouchableOpacity ref={ref} activeOpacity={activeOpacity} onPress={onPress && onPressDebounce} {...rest}/>)
})
