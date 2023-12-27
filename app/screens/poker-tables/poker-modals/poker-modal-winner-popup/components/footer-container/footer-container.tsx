import React, { FunctionComponent, memo } from 'react'

import { FooterContainerProps } from './footer-container.props'
import { CustomImage, CustomText } from '@components'
import { styles } from './footer-container.styles'
import { View } from 'react-native'
import { images } from '@utils'

const FooterContainerComponent: FunctionComponent<FooterContainerProps> = (props) => {
  const { footerText, footerTextStyle, footerStyle, subFooterTextStyle, subFooterText } = props

  return (
    <>
      {!!subFooterText && <CustomText style={[styles.SubFooterText, subFooterTextStyle]}>{subFooterText}</CustomText>}
      <View style={[styles.FooterContainer, footerStyle]}>
        <CustomImage style={styles.Supporters} source={images.image_winner_supporter_left} />
        <CustomText style={[styles.FooterText, footerTextStyle]}>{footerText}</CustomText>
        <CustomImage style={styles.Supporters} source={images.image_winner_supporter_right} />
      </View>
    </>
  )
}

export const FooterContainer = memo(FooterContainerComponent)
