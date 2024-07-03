import React from 'react'
import { View } from 'react-native'
import { CustomText } from '@components'
import { styles } from './m-site-text.styles'

export interface MSiteTextProps {
  body: any
}

export const MSiteText = (props: MSiteTextProps) => {
  const { body } = props
  if (body?.bodyText) {
    return (
      <View style={[styles.BodyTextContainer, body.bodyTextContainerStyle]}>
        <CustomText style={[styles.BodyText, body.bodyTextStyle]}>{body.bodyText}</CustomText>
      </View>
    )
  }
  return null
}
