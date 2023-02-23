import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  MainLogo: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LogoImage: {
    width: 194,
    height: 54,
    marginRight: 10,
  } as ImageStyle,

  SubLogoText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 20,
    marginTop: 10,
  } as TextStyle,

})
