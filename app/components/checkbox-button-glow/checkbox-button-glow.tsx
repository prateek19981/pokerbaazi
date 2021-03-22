import React, { memo, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { CheckboxButtonGlowProps } from './checkbox-button-glow.props'
import { styles } from './checkbox-button-glow.styles'
import { colors, Icon } from '@theme'
import { CheckBox } from 'react-native-elements'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'

const buttonGlowImage = images['image_button_glow']
const buttonNoGlowImage = images['image_button_no_glow']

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
