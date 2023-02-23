import React from 'react'
import { Animated, TextStyle, View } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { CustomImage, CustomText } from '@components'
import { images } from '@utils'

import { styles } from './app-logo.styles'

interface AppLogoProps {
  pbIcon? : 'normal' | 'white' | 'black'
  animated? : boolean
  showSubTitle? : boolean
  logoStyle? : ImageStyle
  subTitleStyle? : TextStyle
  containerStyle? : any
}

const icon = {
  normal: images.logo_pb_blue_white,
  white: images.logo_pb_white_white,
  black: images.logo_pb_blue_black
}
export const AppLogo = (props:AppLogoProps) => {

  const {
    pbIcon = 'normal',
    animated = false,
    showSubTitle = true,
    logoStyle,
    subTitleStyle,
    containerStyle
  } = props

  const Container = animated ? Animated.View : View

  return (
    <Container style={containerStyle}>
      <View style={styles.MainLogo}>
        <CustomImage source={icon[pbIcon]} style={[styles.LogoImage, logoStyle]} />
      </View>
      {showSubTitle ? <CustomText style={[styles.SubLogoText, subTitleStyle]}>India's Biggest Poker Platform</CustomText> : null}
    </Container>
  )
}
