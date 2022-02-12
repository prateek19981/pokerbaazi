import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyFA,
  } as ViewStyle,

  KeyboardContainer: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ScrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 42,
    paddingTop: 52,
  } as ViewStyle,

  ScreenContainer: {
    flex: 1,
    zIndex: 1
  } as ViewStyle,

  Icon: {
    alignSelf: 'center'
  } as ImageStyle,

  PasswordResetText: {
    marginTop: 18,
    marginBottom: 32,
    fontSize: 14,
    color: colors.palette.black,
    textAlign: 'center',
    lineHeight: 17
  } as TextStyle,

  ChangeButton: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 10,
    height: 50,
  } as ViewStyle,

  ChangeButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 23
  } as TextStyle,

  ButtonRadius: {
    borderRadius: 10
  } as ViewStyle,

  TopLeftBGImage: {
    position: 'absolute',
    top: 0,
    width: 70,
    height: 133,
  } as ImageStyle,

  BottomRightBGImage: {
    position: 'absolute',
    bottom: 0,
    right: -23,
    width: 409,
    height: 409,
  } as ImageStyle,
})
