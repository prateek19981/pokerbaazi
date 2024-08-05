import React, { forwardRef, memo, useEffect, useImperativeHandle, useState } from 'react'
import { TextStyle, View, ViewStyle } from 'react-native'

import { colors } from '@theme'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { styles } from './checkbox-button-glow.styles'

export interface CheckboxButtonGlowProps {
  title: string
  isChecked: boolean
  containerStyle?: ViewStyle
  titleStyle?: TextStyle
  onPress? : () => void
}

const CheckButton = forwardRef((props: CheckboxButtonGlowProps, ref) => {
  const { title = "Button", containerStyle, titleStyle, onPress, } = props

  const [isChecked, setChecked] = useState(props.isChecked ?? true)

  useEffect(() => {
    setChecked(props.isChecked)
  }, [props.isChecked])

  useImperativeHandle(ref, () => ({ setChecked }))

  return (
    <CustomTouchableOpacity style={[styles.Container, containerStyle]} onPress={onPress}>
      <View style={[styles.CheckedButtonCommon, isChecked ? styles.CheckedButton : styles.UncheckedButton]}>
        <Icon name={'tick'} size={16} color={isChecked ? colors.palette.blue2F : colors.palette.grey57} />
        <CustomText style={[styles.ButtonLabel, titleStyle]} ellipsizeMode={'tail'}>{title}</CustomText>
      </View>
    </CustomTouchableOpacity>
  )
})

export const CheckboxButtonGlow = memo(CheckButton)
