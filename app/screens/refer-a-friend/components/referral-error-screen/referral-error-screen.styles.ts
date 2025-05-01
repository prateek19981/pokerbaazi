import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts, palette } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ErrorDetail: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    textAlign: 'center',
    letterSpacing: -0.304,
    marginTop: 16,
    justifyContent: 'center'
  } as TextStyle,

  ScreenContainer: {
    flexGrow: 1
  } as ViewStyle,

  ErrorDetailContactUs: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.genericErrorComponentInfoColor,
    textAlign: 'center',
    justifyContent: 'center'
  } as TextStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  } as TextStyle,

  ButtonContainer: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: Device.screenWidth - 32,
    alignItems: 'center',
    position: 'absolute',
    backgroundColor: colors.palette.blue04,
    bottom: 16 | Device.insetBottom
  } as ViewStyle,

  Container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
    paddingHorizontal: 16
  } as ViewStyle,

  CustomLottieView: {
    width: 167,
    height: 120,
    marginVertical: 0
  } as ImageStyle,

  EmptyListContactUsText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    letterSpacing: -0.304,
    textAlign: 'center'
  } as TextStyle,

  ContactUsMail: {
    color: palette.blue04,
    textDecorationLine: 'underline',
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  HeaderContainer: {
    backgroundColor: colors.transparent
  } as ViewStyle
})
