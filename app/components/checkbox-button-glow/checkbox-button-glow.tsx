import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'

import { colors } from '@theme'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { CheckboxButtonGlowProps } from './checkbox-button-glow.props'
import { styles } from './checkbox-button-glow.styles'

const CheckButton = forwardRef((props: CheckboxButtonGlowProps, ref) => {
  const { title = "Button", containerStyle, titleStyle, isChecked = true, onPress, } = props

  const checkIconRef = useRef(null)
  const checkContainerRef = useRef(null)

  const toggleCheck = (status) => {
    if (status) {
      checkContainerRef.current && checkContainerRef.current.setNativeProps({
        style: {
          backgroundColor: colors.palette.blue48,
          borderColor: colors.palette.blue06
        }
      })
      checkIconRef.current && checkIconRef.current.setNativeProps({ style: { color: colors.palette.blue2F } })
    } else {
      checkContainerRef.current && checkContainerRef.current.setNativeProps({
        style: {
          backgroundColor: colors.palette.black24,
          borderColor: colors.palette.black24
        }
      })
      checkIconRef.current && checkIconRef.current.setNativeProps({ style: { color: colors.palette.grey57 } })
    }
  }

  useImperativeHandle(ref, () => ({ toggleCheck }))

  return (
    <CustomTouchableOpacity style={[styles.Container, containerStyle]} onPress={onPress}>
      <View ref={checkContainerRef} style={[styles.CheckedButtonCommon, isChecked ? styles.CheckedButton : styles.UncheckedButton]}>
        <Icon ref={checkIconRef} name={'tick'} size={16} color={isChecked ? colors.palette.blue2F : colors.palette.grey57} />
        <CustomText style={[styles.ButtonLabel, titleStyle]} ellipsizeMode={'tail'}>{title}</CustomText>
      </View>
    </CustomTouchableOpacity>
  )
})

export const CheckboxButtonGlow = memo(CheckButton)
