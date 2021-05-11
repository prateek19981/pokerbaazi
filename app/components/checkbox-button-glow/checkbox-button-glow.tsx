import { colors, Icon } from '@theme'
import { images } from '@utils'
import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { CheckboxButtonGlowProps } from './checkbox-button-glow.props'
import { styles } from './checkbox-button-glow.styles'

const CheckButton: React.FunctionComponent<CheckboxButtonGlowProps> = (props) => {
  const { title = "Button", containerStyle, titleStyle, isChecked = true, onPress, } = props

  return (
    <TouchableOpacity style={[styles.Container, containerStyle]} onPress={onPress} activeOpacity={0.6}>
      <View style={[styles.CheckedButtonCommon, isChecked ? styles.CheckedButton : styles.UncheckedButton]}>
        <Icon name={'tick'} size={16} color={isChecked ? colors.palette.blue2F : colors.palette.grey57} />
        <Text style={[styles.ButtonLabel, titleStyle]} ellipsizeMode={'tail'}>{title}</Text>
      </View>
    </TouchableOpacity>
  )
}

export const CheckboxButtonGlow = memo(CheckButton)
