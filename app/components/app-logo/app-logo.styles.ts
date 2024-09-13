import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const APP_LOGO_RATIO = 194 / 54

export const styles = StyleSheet.create({

  MainLogo: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LogoImage: {
    width: 194,
    height: 194 / APP_LOGO_RATIO,
    marginRight: 10,
  } as ImageStyle,

  SubLogoText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 20,
    marginTop: 10,
  } as TextStyle,

})
