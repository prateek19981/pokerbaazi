import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const BORDER_RADIUS = 12
const BUTTON_HEIGHT = 54
const PADDING_HORIZONTAL = 20
const BUTTON_WIDTH = Math.min(Device.screenWidth, 450) - (PADDING_HORIZONTAL * 2)

export const makeStyles = (colors: Record<string, Record<string, string>>): {
  NextText: TextStyle
  ScrollViewContentStyle: ViewStyle
  NextButtonContainerDisabled: ViewStyle
  EmailDescriptive: TextStyle
  StartButtonContainer: ViewStyle
  ScrollContainer: ViewStyle
  ScreenHeaderContainer: ViewStyle
  RegisterContainer: ViewStyle
  KeyboardView: { marginHorizontal: number; flex: number }
  LoginHeaderStyle: ViewStyle
  NotMemberText: TextStyle
  DisabledTitleStyle: TextStyle
  RegisterText: TextStyle
  Container: ViewStyle
  RegisterBtnHitSlop: { top: number; left: number; bottom: number; right: number }
  NextButtonContainer: ViewStyle
  KeyboardAvoidingViewStyle: ViewStyle
  InputTextStyle: TextStyle
  LoginButtonWrapperContainer: ViewStyle
} => StyleSheet.create({
  ScreenHeaderContainer: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  KeyboardAvoidingViewStyle: {
    flex: 1
  } as ViewStyle,

  LoginHeaderStyle: {
    zIndex: 1000
  } as ViewStyle,

  NextButtonContainer: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NextButtonContainerDisabled: {
    opacity: 0.7,
    backgroundColor: colors.palette.greyA7
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 16
  } as TextStyle,

  DisabledTitleStyle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  } as TextStyle,

  RegisterContainer: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column-reverse',
    paddingBottom: 30
  } as ViewStyle,

  NotMemberText: {
    color: colors.palette.grey646,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  RegisterText: {
    color: colors.palette.blue04,
    fontFamily: fonts.semibold,
    fontSize: 12,
    marginLeft: 4
  } as TextStyle,

  ScrollViewContentStyle: {
    flexGrow: 1
  } as ViewStyle,

  KeyboardView: {
    flex: 1,
    marginHorizontal: 20
  },

  LoginButtonWrapperContainer: {
    marginBottom: 22,
    marginTop: 30
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
    alignItems: 'center'
  } as ViewStyle,

  RegisterBtnHitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5
  },

  ScrollContainer: {
    flexGrow: 1,
    paddingTop: 10
  } as ViewStyle,

  EmailDescriptive: {
    marginTop: 8,
    marginLeft: 4,
    color: colors.palette.grey646,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  StartButtonContainer: {
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.green2E,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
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
  } as TextStyle
})
