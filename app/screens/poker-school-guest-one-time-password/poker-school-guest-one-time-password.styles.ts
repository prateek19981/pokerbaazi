import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  KeyboardContainer: {
    flex: 1
  } as ViewStyle,

  ScrollContainer: {
    flexGrow: 1,
  } as ViewStyle,

  ScreenContainer: {
    flex: 1,
    zIndex: 1
  } as ViewStyle,

  PokerSchoolLogoTextContainer: {
    marginTop: 56,
    alignItems: 'center'
  } as ViewStyle,

  PokerSchoolLogo: {
    height: 84,
    width: 84,
  } as ImageStyle,

  OtpNumber: {
    alignItems: 'center',
    marginTop: 12,
  } as ViewStyle,

  OtpContainer: {
    // height: 96,
    marginTop: 42,
    marginHorizontal: 7,
  } as ViewStyle,

  ResendOTPContainer: {
    flexDirection: 'row',
    marginTop: 33,
    justifyContent: 'center',
  } as ViewStyle,

  NoOtpText: {
    fontSize: 12,
    lineHeight: 24,
    fontFamily: fonts.regular,
    color: colors.palette.grey8B,
  } as TextStyle,

  TimerText: {
    color: colors.palette.blue2D,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 24,
  } as TextStyle,

  ResendOtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue2D,
    lineHeight: 24,
  } as TextStyle,

  NeedHelpContactNavigation: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 28,
    width: 124,
  } as ViewStyle,

  NeedHelpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey9B,
  } as TextStyle,

  ContactUsText: {
    paddingLeft: 2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue2D,
  } as TextStyle,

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

  // OTP container styling
  NumberContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  HiddenTextInputContainer: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    right: 0,
    top: '51%',
    width: '100%',
    height: 32,
    color: colors.palette.green00,
    lineHeight: 1,
    fontSize: 1,
    zIndex: 100,
  } as ViewStyle,

  TextInput: {
    flex: 1,
    marginHorizontal: 24,
    fontSize: 1,
    lineHeight: 0,
    backgroundColor: colors.palette.transparent,
    color: colors.palette.transparent,
  } as TextStyle,

  ContextClickableView: {
    top: 10,
    left: 10,
    right: 0,
    bottom: 0,
    position: 'absolute',
    alignItems: 'center',
    width: 55,
    height: 32,
  } as ViewStyle,

  PasteText: {
    backgroundColor: colors.palette.grey36,
    borderRadius: 2,
    padding: 5,
  } as TextStyle,

  ContextText: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 8,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.grey36,
    transform: [{ rotate: '180deg' }],
    margin: 0,
    marginLeft: 8,
  } as TextStyle,

  EnterTextView: {
    alignItems: 'center',
    marginTop: 13,
    marginBottom: 21,
  } as ViewStyle,

  EnterText: {
    color: colors.palette.grey9B,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  ContainerView: {
    flexDirection: 'row',
  } as ViewStyle,

  TextOutput: {
    flex: 1,
    flexDirection: 'row',
    marginHorizontal: 34,
    justifyContent: 'space-evenly',
  } as TextStyle,

  OutputView: {
    width: 28,
    height: 28,
    borderWidth: 1,
    borderRadius: 4,
    justifyContent: 'center',
    borderColor: colors.palette.greyBF,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  OutputText: {
    color: colors.palette.black,
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
  } as TextStyle,

  ErrorText: {
    color: colors.palette.redAE,
    fontSize: 10,
    lineHeight: 18,
    fontFamily: fonts.regular,
    alignSelf: 'flex-start',
    marginLeft: 26,
    marginTop: -28,
    marginBottom: 4,
  } as TextStyle,
})
