import React, { useCallback } from 'react'
import { ImageStyle, StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import Animated from 'react-native-reanimated'

import { CustomImage, CustomText } from '@components'
import { images } from '@utils'

import { styles } from './app-logo.styles'

interface AppLogoProps {
  pbIcon?: 'normal' | 'white' | 'black'
  animated?: boolean
  showSubTitle?: boolean
  logoStyle?: ImageStyle
  subTitleStyle?: StyleProp<TextStyle>
  containerStyle?: StyleProp<ViewStyle>
}

const icon = {
  normal: images.logo_pb_blue_white,
  white: images.logo_pb_white_white,
  black: images.logo_pb_blue_black
}

export const AppLogo = (props: AppLogoProps) => {

  const {
    pbIcon = 'normal',
    animated = false,
    showSubTitle = true,
    logoStyle,
    subTitleStyle,
    containerStyle
  } = props

  const Content = useCallback(() => (
    <>
      <View style={styles.MainLogo}>
        <CustomImage source={icon[pbIcon]} style={[styles.LogoImage, logoStyle]} />
      </View>
      {showSubTitle ? <CustomText style={[styles.SubLogoText, subTitleStyle]}>{'India\'s Biggest Poker Platform'}</CustomText> : null}
    </>
  ), [pbIcon, logoStyle, showSubTitle, subTitleStyle])

  if (animated) {
    return <Animated.View style={containerStyle}><Content/></Animated.View>
  } else {
    return <View><Content/></View>
  }
}
