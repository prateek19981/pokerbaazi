import { images } from '@utils'
import React, { FC, useCallback } from 'react'
import { ImageStyle, StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import Reanimated from 'react-native-reanimated'
import { CustomFastText, CustomImage } from '../custom-native-components'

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

export const AppLogo: FC<AppLogoProps> = (props) => {
  const { pbIcon = 'normal', animated = false, showSubTitle = true, logoStyle, subTitleStyle, containerStyle } = props

  const Content = useCallback(() => (
    <>
      <View style={styles.MainLogo}>
        <CustomImage source={icon[pbIcon]} style={[styles.LogoImage, logoStyle]} resizeMode={'contain'} />
      </View>
      {showSubTitle
        ? (
          <CustomFastText style={[styles.SubLogoText, subTitleStyle]}>{'India\'s Biggest Poker Platform'}</CustomFastText>
        )
        : null}
    </>
  ), [pbIcon, logoStyle, showSubTitle, subTitleStyle])

  if (animated) {
    return (
      <Reanimated.View style={containerStyle}>
        <Content />
      </Reanimated.View>
    )
  } else {
    return (
      <View>
        <Content />
      </View>
    )
  }
}
