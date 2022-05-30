import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  BottomContainerView: {
    justifyContent: 'center',
    marginTop: 38,
    flexDirection: 'row',
    width: 124,
    alignSelf: 'center',
  } as ViewStyle,

  ContactUsText: {
    paddingLeft: 2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue01,
  } as TextStyle,

  ContainerView: {
    flexDirection: 'row',
    marginBottom: 15,
  } as ViewStyle,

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

  EnterText: {
    color: colors.palette.grey9B,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  EnterTextView: {
    alignItems: 'center',
    marginTop: 13,
    marginBottom: 21,
  } as ViewStyle,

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

  HiddenTextInputContainer: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    right: 0,
    top: '15%',
    width: '100%',
    color: colors.palette.green00,
    lineHeight: 10,
    fontSize: 10,
    zIndex: 100,
  } as ViewStyle,

  MiddleContainer: {
    marginTop: 21,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  NeedHelpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey9B,
  } as TextStyle,

  NoOtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey8B,
  } as TextStyle,

  NumberView: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40
  } as ViewStyle,

  OtpInputContainer: {
    flex: 1,
  } as ViewStyle,

  OtpNumberView: {
    alignItems: 'center',
    marginTop: 27,
  } as ViewStyle,

  OtpNumberViewText: {
    color: isDark ? colors.palette.greyD3D : colors.palette.greyD3D,
  } as TextStyle,

  OutputText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black,
    fontSize: 16,
    fontFamily: fonts.semibold,
    textAlign: 'center',
  } as TextStyle,

  OutputView: {
    height: 32,
    width: 32,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.white,
    borderColor: isDark ? colors.palette.black27 : colors.palette.greyBF,
    borderWidth: 1,
    justifyContent: 'center',
    borderRadius: 4
  } as ViewStyle,

  PasteText: {
    backgroundColor: colors.palette.grey36,
    borderRadius: 2,
    padding: 5,
  } as TextStyle,

  ResendOtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  Root: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  TextInput: {
    flex: 1,
    marginHorizontal: 24,
    fontSize: 1,
    lineHeight: 0,
    backgroundColor: colors.palette.transparent,
    color: colors.palette.transparent,
  } as TextStyle,

  TextOutput: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  } as TextStyle,

  TimerText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12,
  } as TextStyle,

  TimerView: {
    marginLeft: 6,
  } as ViewStyle,

  TouchableText: {} as TextStyle,

  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1,
  } as ViewStyle,

  LoginHeader: {
    zIndex: 1000,
  },

  OtpContainer: {
    height: 96,
    marginHorizontal: 7,
    marginTop: 20,
    backgroundColor: 'transparent'
  },

  ContentContainer: {
    flexGrow: 1,
  },
  KeyboardView: {
    flex: 1
  },
  ScreenHeaderContainer: { backgroundColor: 'transparent' },
  OTPTitle: {
    color: colors.palette.greyD3D,
    fontSize: 16,
    lineHeight: 20
  },
  NumberViewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12
  },
  EditText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginLeft: 8,
    color: colors.palette.white
  }
})
