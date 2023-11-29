import React, { FunctionComponent, memo } from 'react'

import { FooterButtonProps } from './footer-button.props'
import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { styles } from './footer-button.styles'
import { colors } from '@theme'

const FooterButtonComponent: FunctionComponent<FooterButtonProps> = (props) => {
  const { onPress, iconImage, text } = props

  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.ShareContainer}>
      <CustomImage style={styles.Share} source={iconImage} tintColor={colors.palette.white} />
      <CustomText style={styles.ShareText}>{text}</CustomText>
    </CustomTouchableOpacity>
  )
}

export const FooterButton = memo(FooterButtonComponent)
