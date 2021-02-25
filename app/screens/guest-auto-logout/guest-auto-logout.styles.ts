import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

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

  GuestAutoLogoutImage: {
    width: Device.screenWidth - 10,
    height: 175,
    resizeMode: 'contain'
  } as ImageStyle,

  TryAgain: {
    color: colors.palette.grey61,
    textDecorationLine: 'underline',
  } as TextStyle,

  Wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
})
