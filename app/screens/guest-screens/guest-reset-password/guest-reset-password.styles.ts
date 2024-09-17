import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const BORDER_RADIUS = 12
const BUTTON_HEIGHT = 54
const PADDING_HORIZONTAL = 20
export const BUTTON_WIDTH = Math.min(Device.screenWidth, 450) - (PADDING_HORIZONTAL * 2)

export const makeStyles = (colors: Record<string, Record<string, string>>): {
  Form: ViewStyle
  ContainerPasswordStrength: ViewStyle
  EnterText: TextStyle
  KeyboardView: ViewStyle
  PasswordStrengthMeter: ViewStyle
  DisabledTitleStyle: { color: string }
  Container: ViewStyle
  labelStyle: { alignSelf: string; paddingLeft: number }
  ButtonRadius: ViewStyle
  NoOtpText: TextStyle
  ChangeButtonContainer: ViewStyle
  PasswordStrength: TextStyle
  ChangeButtonText: TextStyle
  StartButtonContainer: ViewStyle
  InputWrapper: ViewStyle
  ScreenHeaderContainer: ViewStyle
  MT16: ViewStyle
  ContentPasswordSymbol: TextStyle
  TimerText: TextStyle
  ResendOtpText: TextStyle
  PasswordStrengthProgress: { width: number; marginLeft: number; height: number }
  OTPTitleText: { fontFamily: string; color: string; fontSize: number }
  OtpContainer: { marginTop: number }
  ChangeButton: ViewStyle
  TimerView: ViewStyle
  ChangeButtonDisabled: ViewStyle
  InputStyle: TextStyle
  PasswordStrengthStatus: TextStyle
  ContentContainer: ViewStyle
  PasswordFailureText: TextStyle
  ContentPasswordHeader: TextStyle
  MiddleContainer: ViewStyle
} => StyleSheet.create({

  KeyboardView: {
    flex: 1
  } as ViewStyle,

  ScreenHeaderContainer: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1
  } as ViewStyle,

  Form: {
    width: BUTTON_WIDTH
  } as ViewStyle,

  PasswordStrength: {
    fontSize: 10,
    color: colors.palette.redFF,
    marginLeft: 10
  } as TextStyle,

  MT16: {
    marginTop: 16
  } as ViewStyle,

  PasswordStrengthMeter: {
    marginTop: 16,
    marginBottom: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  PasswordStrengthProgress: {
    marginLeft: 6,
    width: BUTTON_WIDTH / 2,
    height: 2
  },

  PasswordStrengthStatus: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.redD5,
    textTransform: 'capitalize'
  } as TextStyle,

  ContainerPasswordStrength: {
    width: BUTTON_WIDTH,
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'space-between'
  } as ViewStyle,

  ContentPasswordHeader: {
    alignSelf: 'center',
    fontSize: 18,
    fontFamily: fonts.semibold
  } as TextStyle,

  ContentPasswordSymbol: {
    alignSelf: 'center',
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  ChangeButtonContainer: {
    marginVertical: 18
  } as ViewStyle,

  ChangeButton: {
    backgroundColor: colors.palette.green04,
    width: BUTTON_WIDTH,
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ChangeButtonDisabled: {
    opacity: 0.7,
    backgroundColor: colors.palette.greyA7
  } as ViewStyle,

  ButtonRadius: {
    borderRadius: 5
  } as ViewStyle,

  ChangeButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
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
    justifyContent: 'center'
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
    marginTop: 28
  },

  labelStyle: {
    alignSelf: 'flex-start',
    paddingLeft: 15
  },

  NoOtpText: {
    color: colors.palette.grey646,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  TimerText: {
    color: colors.palette.blue04,
    fontFamily: fonts.semibold,
    fontSize: 12
  } as TextStyle,

  TimerView: {
    width: 70,
    flexDirection: 'row'
  } as ViewStyle,

  ResendOtpText: {
    color: colors.palette.blue04,
    fontFamily: fonts.semibold,
    fontSize: 12
  } as TextStyle,

  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  InputWrapper: {
    marginTop: 20,
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
    backgroundColor: colors.palette.greyFA,
    borderWidth: 1,
    borderColor: colors.palette.greyE6
  } as ViewStyle,

  DisabledTitleStyle: { color: colors.palette.white },
  OTPTitleText: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.medium
  },

  StartButtonContainer: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.green2E,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  InputStyle: {
    height: BUTTON_HEIGHT,
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
    marginLeft: 10,
    paddingRight: 8
  } as TextStyle
})
