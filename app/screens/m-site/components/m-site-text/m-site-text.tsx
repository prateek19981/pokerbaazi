import React, { PropsWithChildren } from 'react'
import { View } from 'react-native'
import { CustomFastText, CustomImageBackground } from '@components'
import { styles } from './m-site-text.styles'

export interface MSiteTextProps {
  body: any
}

const ContainerComponent = (props: PropsWithChildren<MSiteTextProps>): React.JSX.Element => {
  const { body, children } = props
  if (body?.bgImageUri) {
    return <CustomImageBackground source={{ uri: body.bgImageUri }} style={body.bgImageStyle}>
      <View  style={[styles.BodyTextContainer, body.bodyTextContainerStyle]}>
        {children}
      </View>
    </CustomImageBackground>
  }
  return  <View  style={[styles.BodyTextContainer, body.bodyTextContainerStyle]}>
    {children}
  </View>
}

export const MSiteText = (props: MSiteTextProps) => {
  const { body } = props
  if (body?.bodyText || body?.headerText) {
    return (
      <ContainerComponent {...props}>
        {body?.headerText ? <CustomFastText style={[styles.HeaderText, body.headerTextStyle]}>{body.headerText}</CustomFastText> : null}
        {body?.bodyText ? <CustomFastText style={[styles.BodyText, body.bodyTextStyle]}>{body.bodyText}</CustomFastText> : null}
      </ContainerComponent>
    )
  }
  return null
}
