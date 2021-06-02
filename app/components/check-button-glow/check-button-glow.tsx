import { colors, Icon } from '@theme'
import { images } from '@utils'
import React, { memo } from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { CustomImage } from '../custom-image/custom-image'
import { CheckButtonGlowProps } from './check-button-glow.props'
import { styles } from './check-button-glow.styles'

const CheckButton: React.FunctionComponent<CheckButtonGlowProps> = (props) => {
  const { title = "Button", containerStyle, titleStyle, isChecked = true, onPress, imageStyle } = props

  return (
    <TouchableOpacity style={[styles.Container, containerStyle]} onPress={onPress} activeOpacity={1}>
      <CustomImage style={[styles.ImageBackground, imageStyle]} source={isChecked ? images['image_button_glow'] : images['image_button_no_glow']} />
      <Icon name={'tick'} size={15} color={isChecked ? colors.palette.blue2F : colors.palette.grey57} />
      <Text style={[styles.ButtonLabel, titleStyle]} ellipsizeMode={'tail'}>{title}</Text>
    </TouchableOpacity>
  )
}

export const CheckButtonGlow = memo(CheckButton)
