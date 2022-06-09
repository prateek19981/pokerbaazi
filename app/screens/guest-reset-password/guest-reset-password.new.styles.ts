import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 6
const BUTTON_HEIGHT = 48

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  KeyboardView: {
    flex: 1,
    // backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
    // backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  Form: {
    // paddingHorizontal: 10,
    // paddingTop: 10,
    marginHorizontal: 16,
    marginTop: 24
  } as ViewStyle,

  PasswordStrength: {
    fontSize: 10,
    color: colors.palette.redFF,
    marginLeft: 10
  } as TextStyle,

  MT16: {
    marginTop: 16,
  } as ViewStyle,

  PasswordStrengthMeter: {
    marginTop: 16,
    marginBottom: 5,
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  PasswordStrengthProgress: {
    display: 'flex',
    flex: 8,
    height: 2,
  },

  PasswordStrengthStatus: {
    display: 'flex',
    fontSize: 10,
    color: colors.palette.redD5,
    textTransform: 'capitalize',
    flex: 2,
  } as TextStyle,

  ContainerPasswordStrength: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'space-between'
  } as ViewStyle,

  ContentPasswordHeader: {
    alignSelf: 'center',
    fontSize: 18,
    fontFamily: fonts.regular
  } as TextStyle,

  ContentPasswordSymbol: {
    alignSelf: 'center',
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle,

  ChangeButtonContainer: {
    marginVertical: 18,
  } as ViewStyle,

  ChangeButton: {
    paddingTop: 9,
    paddingBottom: 8,
    backgroundColor: colors.palette.green2E,
    borderRadius: 5
  } as ViewStyle,

  ChangeButtonDisabled: {
    paddingTop: 9,
    paddingBottom: 8,
    borderRadius: 5,
    opacity: 0.7
  } as ViewStyle,

  ButtonRadius: {
    borderRadius: 5
  } as ViewStyle,

  ChangeButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 23
  } as TextStyle,

  PasswordFailureText: {
    fontSize: 12,
    color: colors.palette.grey9E,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 25,
    marginHorizontal: 19
  } as TextStyle,

  MiddleContainer: {
    marginTop: 21,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  EnterText: {
    color: colors.palette.grey9B,
    fontSize: 12,
    lineHeight: 14,
    marginBottom: 15,
    paddingLeft: 12,
    display: 'none'
  } as TextStyle,

  OtpContainer: {
    marginTop: 28,
  },

  labelStyle: {
    alignSelf: 'flex-start',
    paddingLeft: 15,
  },

  NoOtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey8B,
  } as TextStyle,

  TimerText: {
    color: colors.palette.greyC8,
    fontFamily: fonts.regular,
    fontSize: 12,
  } as TextStyle,

  TimerView: {
    width: 70,
    flexDirection: 'row',
  } as ViewStyle,

  ResendOtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyC8,
  } as TextStyle,

  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1,
  } as ViewStyle,

  InputWrapper: {
    marginTop: 20,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.black75,
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
  },
  DisabledTitleStyle: { color: colors.palette.white },
  OTPTitleText: {
    color: colors.palette.grey909,
    fontSize: 12
  },

  StartButtonContainer: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.green2E,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  InputStyle: {
    height: BUTTON_HEIGHT,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginLeft: 10,
    paddingRight: 8,
  },
})
