import { CustomFastText, CustomImage, CustomImageSource, CustomTouchableOpacity } from '@components'
import React, { FC, memo } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { styles } from './footer-button.styles'

export interface FooterButtonProps {
  onPress: (() => void | Promise<void>) | undefined
  iconImage: CustomImageSource
  text: string
  image?: CustomImageSource
  buttonStyle?: StyleProp<ViewStyle>
  textColor?: string
}

const FooterButtonComponent: FC<FooterButtonProps> = (props) => {
  const { onPress, image, iconImage, text, buttonStyle, textColor } = props

  return (
    <CustomTouchableOpacity onPress={onPress} style={[styles.ButtonContainer, !image && styles.ButtonContainerStyle, buttonStyle]}>
      {image && <CustomImage style={styles.Image} source={image} contentFit={'contain'} />}
      <View style={[styles.ButtonContent, !image && styles.CommonContent]}>
        <CustomImage style={[styles.Icon, textColor ? { tintColor: textColor } : {}]} source={iconImage} />
        <CustomFastText style={[styles.ButtonText, textColor ? { color: textColor } : {}]}>{text}</CustomFastText>
      </View>
    </CustomTouchableOpacity>
  )
}

export const FooterButton = memo(FooterButtonComponent)
