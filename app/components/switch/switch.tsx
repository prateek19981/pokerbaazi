import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { SwitchProps } from '../switch/switch.props'
import { TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { styles } from './switch.styles'

const SwitchInternal = forwardRef((props: SwitchProps, ref) => {
  const {
    value = false,
    onValueChange,
    thumbColor = colors.palette.whiteFF,
    disabled = false,
    activeTrackColor = colors.palette.green32,
    inActiveTrackColor = colors.palette.grey3C,
    thumbStyle,
    style,
  } = props

  const switchRef = useRef<TouchableOpacity>(null)
  const currentStateRef = useRef<boolean>(value)

  const setColor = useRef(() => {
    console.log('setColor', currentStateRef.current)
    switchRef.current.setNativeProps({
      style: !currentStateRef.current
        ? { alignItems: 'flex-start', backgroundColor: inActiveTrackColor }
        : { alignItems: 'flex-end', backgroundColor: activeTrackColor },
    })
  }).current

  const setValue = useCallback(
    value => {
      currentStateRef.current = value
      setColor()
      onValueChange && onValueChange(currentStateRef.current)
    },
    [onValueChange],
  )

  useImperativeHandle(ref, () => ({ setValue }))

  useEffect(() => {
    currentStateRef.current !== value && setValue(value)
  }, [value])

  const onPress = useRef(() => {
    setValue(!currentStateRef.current)
  }).current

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
