import React, { memo, useRef } from 'react'
import { SwitchProps } from '../switch/switch.props'
import { TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { styles } from './switch.styles'

const SwitchInternal: React.FunctionComponent<SwitchProps> = props => {
  const {
    value = false,
    onValueChange,
    thumbColor = '#f5dd4b',
    trackColor = '#767577',
    disabled = false,
    activeTrackColor = '#5f9ea0',
    inActiveTrackColor = '#3e3e3e',
    thumbStyle,
    containerStyle,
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

  const onPress = () => {
    setColor()
    currentStateRef.current = !currentStateRef.current
    onValueChange && onValueChange(currentStateRef.current)
  }

  return (
    <TouchableOpacity
      ref={switchRef}
      style={[styles.Container, { backgroundColor: currentStateRef.current ? activeTrackColor : inActiveTrackColor }, containerStyle]}
      onPress={onPress}
      activeOpacity={1}
      disabled={disabled}
    >
      <View style={[styles.Thumb, { backgroundColor: thumbColor }, thumbStyle]} />
    </TouchableOpacity>
  )
}

export const Switch = memo(SwitchInternal)
