import { CustomFastText, CustomImage, CustomImageSource, CustomLinearGradient, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import React, { FC, memo } from 'react'
import { ViewStyle } from 'react-native'
import { styles } from './footer-button.styles'

export interface FooterButtonProps {
  onPress: (() => void | Promise<void>) | undefined
  iconImage: CustomImageSource
  text: string
  containerStyle?: ViewStyle
  linearGradientColors?: string[]
}

const FooterButtonComponent: FC<FooterButtonProps> = (props) => {
  const { onPress, iconImage, text, containerStyle, linearGradientColors = [colors.palette.grey2828, colors.palette.black1A1A] } = props

  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.ButtonContainer}>
      <CustomLinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.ButtonContainer, containerStyle]}
        colors={linearGradientColors}
      >
        <CustomImage style={styles.Icon} source={iconImage} />
        <CustomFastText style={styles.ButtonText}>{text}</CustomFastText>
      </CustomLinearGradient>
    </CustomTouchableOpacity>
  )
}

export const FooterButton = memo(FooterButtonComponent)
