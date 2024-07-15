import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'
import { FooterButtonProps } from './footer-button.props'
import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { styles } from './footer-button.styles'

const FooterButtonComponent: FunctionComponent<FooterButtonProps> = (props) => {
  const { onPress, image, iconImage, text, buttonStyle, textColor } = props

  return (
    <CustomTouchableOpacity onPress={onPress} style={[styles.ButtonContainer, !image && styles.ButtonContainerStyle, buttonStyle]}>
      {image && <CustomImage style={styles.Image} source={image} contentFit={'contain'}/>}
      <View style={[styles.ButtonContent, !image && styles.CommonContent]}>
        <CustomImage style={[styles.Icon, textColor ? { tintColor: textColor } : null]} source={iconImage} />
        <CustomText style={[styles.ButtonText, textColor ? { color: textColor } : null]}>{text}</CustomText>
      </View>
    </CustomTouchableOpacity>
  )
}

export const FooterButton = memo(FooterButtonComponent)
