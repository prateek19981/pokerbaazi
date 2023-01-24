import React, { memo } from 'react'

import { colors } from '@theme'
import { images } from '@utils'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { CheckButtonGlowProps } from './check-button-glow.props'
import { styles } from './check-button-glow.styles'

const CheckButton: React.FunctionComponent<CheckButtonGlowProps> = (props) => {
  const { title = "Button", containerStyle, titleStyle, isChecked = true, onPress, imageStyle } = props

  return (
    <CustomTouchableOpacity style={[styles.Container, containerStyle]} onPress={onPress} activeOpacity={1}>
      <CustomImage style={[styles.ImageBackground, imageStyle]} source={isChecked ? images['image_button_glow'] : images['image_button_no_glow']} />
      <Icon name={'tick'} size={15} color={isChecked ? colors.palette.blue2F : colors.palette.grey57} />
      <CustomText style={[styles.ButtonLabel, titleStyle]} ellipsizeMode={'tail'}>{title}</CustomText>
    </CustomTouchableOpacity>
  )
}

export const CheckButtonGlow = memo(CheckButton)
