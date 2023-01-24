import React from 'react'
import { Animated, TextStyle, View } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { CustomImage, CustomText, Icon } from '@components'
import { images } from '@utils'
import { colors } from '@theme'

import { styles } from './app-logo.styles'

interface AppLogoProps {
  textLogoSize? : number
  pbIcon? : 'normal' | 'white'
  animated? : boolean
  showSubTitle? : boolean
  logoStyle? : ImageStyle
  subTitleStyle? : TextStyle
  containerStyle? : any
}

const icon = {
  normal: images.logo_pb,
  white: images.logo_pb_white
}
export const AppLogo = (props:AppLogoProps) => {

  const {
    pbIcon = 'normal',
    textLogoSize = 35,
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
        <Icon name={'pokerbaazi-icon'} size={textLogoSize} color={colors.palette.white} />
      </View>
      {showSubTitle ? <CustomText style={[styles.SubLogoText, subTitleStyle]}>India's Biggest Poker Platform</CustomText> : null}
    </Container>
  )
}
