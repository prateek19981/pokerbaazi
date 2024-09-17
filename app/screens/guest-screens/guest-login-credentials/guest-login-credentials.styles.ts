import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const PADDING_HORIZONTAL = 20
const BORDER_RADIUS = 12
const BUTTON_HEIGHT = 54
const BUTTON_WIDTH = Math.min(Device.screenWidth, 450) - (PADDING_HORIZONTAL * 2)
const SPACING = 20
const PADDING_BOTTOM = Device.isIOS ? (Device.insetBottom || 14) : (Device.insetBottom || 14)
const ERROR_HEIGHT = 20

export const makeStyles = (colors: Record<string, Record<string, string>>, isDark: boolean): {
  NextText: TextStyle
  LoginText: TextStyle
  ContactTextOne: TextStyle
  NextButtonContainerDisabled: ViewStyle
  ContactTextTwo: TextStyle
  StartButtonContainer: ViewStyle
  ScrollContainer: ViewStyle
  PasswordIcon: ViewStyle
  ScreenHeaderContainer: ViewStyle
  RegisterContainer: ViewStyle
  KeyboardView: ViewStyle
  NotMemberText: TextStyle
  ContactTextContainer: ViewStyle
  LoginWithPhoneNumber: ViewStyle
  RegisterText: TextStyle
  Container: ViewStyle
  RegisterBtnHitSlop: { top: number; left: number; bottom: number; right: number }
  InputContainer: ViewStyle
  NextButtonContainer: ViewStyle
  ErrorTextStyle: TextStyle
  ErrorTextContainer: ViewStyle
  KeyboardAvoidingViewStyle: ViewStyle
  InputTextStyle: TextStyle
} => StyleSheet.create({

  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  ScreenHeaderContainer: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ContactTextContainer: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
    alignItems: 'center'
  } as ViewStyle,

  LoginWithPhoneNumber: {
    alignSelf: 'center',
    paddingHorizontal: 20,
    marginTop: SPACING
  } as ViewStyle,

  LoginText: {
    color: colors.palette.blue04,
    fontSize: 15,
    fontFamily: fonts.semibold
  } as TextStyle,

  ContactTextOne: {
    color: colors.palette.grey646,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  ContactTextTwo: {
    fontSize: 12,
    marginLeft: 4,
    color: colors.palette.blue04,
    fontFamily: fonts.semibold
  } as TextStyle,

  KeyboardAvoidingViewStyle: {
    flex: 1
  } as ViewStyle,

  NextButtonContainer: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    marginTop: SPACING,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  NextButtonContainerDisabled: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.7,
    backgroundColor: colors.palette.greyA7
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 16
  } as TextStyle,

  RegisterContainer: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column-reverse',
    paddingBottom: PADDING_BOTTOM
  } as ViewStyle,

  NotMemberText: {
    color: colors.palette.grey646,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  RegisterText: {
    marginLeft: 4,
    fontFamily: fonts.semibold,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04
  } as TextStyle,

  KeyboardView: {
    flex: 1
  } as ViewStyle,

  RegisterBtnHitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5
  },

  ScrollContainer: {
    flexGrow: 1
  } as ViewStyle,

  StartButtonContainer: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.green2E,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  InputContainer: {
    marginTop: 8
  } as ViewStyle,

  InputTextStyle: {
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
    marginTop: 2,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
    backgroundColor: colors.palette.greyFA,
    borderWidth: 1,
    borderColor: colors.palette.greyE6
  } as TextStyle,

  PasswordIcon: {
    position: 'absolute',
    height: BUTTON_HEIGHT,
    width: 40,
    top: ERROR_HEIGHT,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ErrorTextContainer: {
    height: ERROR_HEIGHT,
    marginLeft: 4,
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ErrorTextStyle: {
    textAlign: 'left',
    color: colors.palette.red4E,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle
})
