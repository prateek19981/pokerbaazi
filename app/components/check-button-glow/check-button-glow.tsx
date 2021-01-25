import React, { memo, useRef } from 'react'
import { ImageBackground, Text, TouchableOpacity, View } from 'react-native'
import { CheckButtonGlowProps } from './check-button-glow.props'
import { styles } from './check-button-glow.styles'
import { colors, Icon } from '@theme'
import { CheckBox } from 'react-native-elements'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'

const buttonGlowImage = images['image_button_glow']
const buttonNoGlowImage = images['image_button_no_glow']

const CheckButton: React.FunctionComponent<CheckButtonGlowProps> = (props) => {
  const { title = "Button", containerStyle, titleStyle, isChecked = true, onPress, } = props

  return (
    <TouchableOpacity style={[styles.Container, containerStyle]} onPress={onPress} activeOpacity={1}>
      <CustomImage style={styles.ImageBackground} source={isChecked ? buttonGlowImage : buttonNoGlowImage} />
      <Icon name={'tick'} size={15} color={isChecked ? colors.palette.blue2F : colors.palette.grey57} />
      <Text style={[styles.ButtonLabel, titleStyle]} ellipsizeMode={'tail'}>{title}</Text>
    </TouchableOpacity>
  )
}

export const CheckButtonGlow = memo(CheckButton)
