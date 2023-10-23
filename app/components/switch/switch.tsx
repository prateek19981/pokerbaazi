import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'

import { colors } from '@theme'
import { useStores } from '@models'
import { AppHaptics } from '@utils'

import { CustomTouchableOpacity } from '../custom-native-components'

import { SwitchProps } from '../switch/switch.props'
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
    hitSlop = { top: 0, left: 0, right: 0, bottom: 0 },
    onToggle
  } = props

  const switchRef = useRef<any>(null)
  const currentStateRef = useRef<boolean>(value)
  const store = useStores()

  const setColor = useRef(() => {
    switchRef.current.setNativeProps({
      style: !currentStateRef.current
        ? { alignItems: 'flex-start', backgroundColor: inActiveTrackColor }
        : { alignItems: 'flex-end', backgroundColor: activeTrackColor },
    })
  }).current

  useEffect(() => {
    setColor()
  }, [])

  const setValue = useCallback(
    (value: boolean, shouldVibrate = true) => {
      currentStateRef.current = value
      store.PokerTables.isVibrationSelected && shouldVibrate && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Medium)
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
    if (onToggle) onToggle()
    setValue(!currentStateRef.current)
  }).current

  return (
    <CustomTouchableOpacity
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
      hitSlop={hitSlop}
    >
      <View style={[styles.Thumb, { backgroundColor: thumbColor }, thumbStyle]} />
    </CustomTouchableOpacity>
  )
})

export const Switch = memo(SwitchInternal)
