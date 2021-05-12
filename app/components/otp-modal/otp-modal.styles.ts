import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  SwipeContentStyle: {
    paddingTop: 40,
  },

  SwipeContainerStyle: {
    flex: 0.9
  } as ViewStyle,

  Container: {} as ViewStyle,

  ContainerLock: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1,
    marginHorizontal: 16,
  } as ViewStyle,

  CrossIcon: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    marginRight: 10,
    marginBottom: -6,
  } as ImageStyle,

  AlertInfoContainer: {
    paddingTop: 50,
    marginTop: 33,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  mt50: {
    marginTop: 50,
  },
  mb20: {
    marginBottom: 20,
  },
  OTPText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.palette.black00,
    alignSelf: 'center',
  },
  EmailMobileText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.black00,
    alignSelf: 'center',
    marginTop: 3,
    textAlign: 'center',
    paddingHorizontal: 10
  },
  OTPTextContainer: {
    marginTop: 19,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  TimerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  NoOtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey8B,
    textAlign: 'center',
  } as TextStyle,

  TimerText: {
    color: colors.palette.redC2,
    fontFamily: fonts.regular,
    fontSize: 12,
    width: 70
  } as TextStyle,

  TimerView: {
    width: 70,
    flexDirection: 'row',
  } as ViewStyle,

  ResendOtpText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
  } as TextStyle,

  ContainerSubmitButton: {
    paddingVertical: 20,
    paddingHorizontal: 24,
  } as ViewStyle,

  ContainerButton: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle,

  // OTP Component Styling
  NumberView: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20
  } as ViewStyle,

  HiddenTextInputContainer: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    right: 0,
    top: 0,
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

  PasteText: {
    backgroundColor: colors.palette.grey36,
    borderRadius: 2,
    padding: 5,
  } as TextStyle,

  EnterTextView: {
    alignItems: 'center',
    marginTop: 13,
    marginBottom: 21,
  } as ViewStyle,

  ContainerView: {
    flexDirection: 'row',
  } as ViewStyle,

  TextOutput: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  } as TextStyle,

  OutputView: {
    height: 32,
    width: 36,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.greyBF,
    borderBottomWidth: 1,
    justifyContent: 'center',
  } as ViewStyle,

  BoxView: {
    height: 32,
    width: 36,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.greyBF,
    borderWidth: 1,
    justifyContent: 'center',
  } as ViewStyle,

  OutputText: {
    color: colors.palette.black,
    fontSize: 20,
    textAlign: 'center',
  } as TextStyle,

  ErrorText: {
    color: colors.palette.redAE,
    fontSize: 10,
    fontFamily: fonts.regular,
    alignSelf: 'center',
    textAlign: 'center',
    marginTop: 8,
  } as TextStyle,
})
