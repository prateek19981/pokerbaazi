import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ErrorDetail: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey97,
  } as TextStyle,

  ErrorTitle: {
    fontSize: 20,
    fontFamily: fonts.medium,
    color: colors.palette.grey61,
    lineHeight: 80,
  } as TextStyle,

  NoConnectionImage: {
    resizeMode: 'contain',
    width: 375,
    height: 136,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  TryAgain: {
    color: colors.palette.grey61,
    textDecorationLine: 'underline',
  } as TextStyle,

  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
})
