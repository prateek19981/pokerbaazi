import React from 'react'
import { View } from 'react-native'
import { CustomFastText } from '@components'
import { styles } from './m-site-text.styles'

export interface MSiteTextProps {
  body: any
}

export const MSiteText = (props: MSiteTextProps) => {
  const { body } = props
  if (body?.bodyText || body?.headerText) {
    return (
      <View style={[styles.BodyTextContainer, body.bodyTextContainerStyle]}>
        {body?.headerText ? <CustomFastText style={[styles.HeaderText, body.headerTextStyle]}>{body.headerText}</CustomFastText> : null}
        {body?.bodyText ? <CustomFastText style={[styles.BodyText, body.bodyTextStyle]}>{body.bodyText}</CustomFastText> : null}
      </View>
    )
  }
  return null
}
