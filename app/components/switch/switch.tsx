import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { SwitchProps } from '../switch/switch.props'
import { TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { styles } from './switch.styles'

const SwitchInternal = forwardRef((props: SwitchProps, ref) => {
  const {
    value = false,
    onValueChange,
    thumbColor = '#f5dd4b',
    trackColor = '#767577',
    disabled = false,
    activeTrackColor = '#5f9ea0',
    inActiveTrackColor = '#3e3e3e',
    thumbStyle,
    style,
    pointerEvents,
  } = props

  const switchRef = useRef<TouchableOpacity>(null)
  const currentStateRef = useRef<boolean>(value)

  const setColor = () => {
    switchRef.current.setNativeProps({
      style: currentStateRef.current
        ? { alignItems: 'flex-start', backgroundColor: inActiveTrackColor }
        : { alignItems: 'flex-end', backgroundColor: activeTrackColor },
    })
  }

  const setValue = value => {
    currentStateRef.current = value
    setColor()
  }

  useImperativeHandle(ref, () => ({ setValue }))

  const onPress = () => {
    setColor()
    currentStateRef.current = !currentStateRef.current
    onValueChange && onValueChange(currentStateRef.current)
  }

  return (
    <TouchableOpacity
      ref={switchRef}
      {...props}
      style={[
        styles.Container,
        { backgroundColor: currentStateRef.current ? activeTrackColor : inActiveTrackColor },
        style,
      ]}
      onPress={onPress}
      activeOpacity={1}
      disabled={disabled}
    >
      <View style={[styles.Thumb, { backgroundColor: thumbColor }, thumbStyle]} />
    </TouchableOpacity>
  )
})

export const Switch = memo(SwitchInternal)
