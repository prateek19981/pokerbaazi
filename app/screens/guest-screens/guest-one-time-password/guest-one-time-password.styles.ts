import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const PADDING_HORIZONTAL = 20
const BUTTON_WIDTH = Math.min(Device.screenWidth, 450) - (PADDING_HORIZONTAL * 2)

export const makeStyles = (colors: Record<string, Record<string, string>>): {
  TextOutput: TextStyle
  OutputView: ViewStyle
  OtpInputContainer: ViewStyle
  EnterText: TextStyle
  EnterTextView: ViewStyle
  HiddenTextInputContainer: ViewStyle
  OutputText: TextStyle
  PasteText: TextStyle
  KeyboardView: ViewStyle
  OTPTitle: TextStyle
  Container: ViewStyle
  ContextClickableView: ViewStyle
  ContextText: TextStyle
  BottomContainerView: ViewStyle
  TimerContainer: ViewStyle
  OtpNumberView: ViewStyle
  NoOtpText: TextStyle
  NumberView: ViewStyle
  TextInput: TextStyle
  EditText: TextStyle
  ErrorText: TextStyle
  Root: ViewStyle
  ScreenHeaderContainer: ViewStyle
  ResendOtpText: TextStyle
  TimerText: TextStyle
  ContactUsText: TextStyle
  OtpContainer: ViewStyle
  NeedHelpText: TextStyle
  NumberViewContainer: ViewStyle
  ContentContainer: ViewStyle
  OtpNumberViewText: TextStyle
  ContainerView: ViewStyle
  MiddleContainer: ViewStyle
} => StyleSheet.create({
  BottomContainerView: {
    justifyContent: 'center',
    marginTop: 38,
    flexDirection: 'row',
    width: 124,
    alignSelf: 'center'
  } as ViewStyle,

  ContactUsText: {
    paddingLeft: 2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue01
  } as TextStyle,

  ContainerView: {
    flexDirection: 'row',
    marginBottom: 15
  } as ViewStyle,

  ContextClickableView: {
    top: 10,
    left: 10,
    right: 0,
    bottom: 0,
    position: 'absolute',
    alignItems: 'center',
    width: 55,
    height: 32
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
    marginLeft: 8
  } as TextStyle,

  EnterText: {
    color: colors.palette.grey9B,
    fontSize: 12,
    lineHeight: 14
  } as TextStyle,

  EnterTextView: {
    alignItems: 'center',
    marginTop: 13,
    marginBottom: 21
  } as ViewStyle,

  ErrorText: {
    color: colors.palette.redAE,
    fontSize: 10,
    lineHeight: 18,
    fontFamily: fonts.regular,
    alignSelf: 'flex-start',
    marginLeft: 26,
    marginTop: -28,
    marginBottom: 4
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
    zIndex: 100
  } as ViewStyle,

  MiddleContainer: {
    marginTop: 21,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  NeedHelpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey9B
  } as TextStyle,

  NoOtpText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey646
  } as TextStyle,

  TimerContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  NumberView: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40
  } as ViewStyle,

  OtpInputContainer: {
    flex: 1
  } as ViewStyle,

  OtpNumberView: {
    alignItems: 'center',
    alignSelf: 'center'
  } as ViewStyle,

  OutputText: {
    fontSize: 30,
    textAlign: 'center',
    fontFamily: fonts.semibold,
    color: colors.palette.blue04
  } as TextStyle,

  OutputView: {
    height: 50,
    width: 50,
    backgroundColor: colors.palette.greyFA,
    borderWidth: 1,
    borderColor: colors.palette.greyE6,
    justifyContent: 'center',
    borderRadius: 4
  } as ViewStyle,

  PasteText: {
    backgroundColor: colors.palette.grey36,
    borderRadius: 2,
    padding: 5
  } as TextStyle,

  ResendOtpText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.blue04
  } as TextStyle,

  Root: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  TextInput: {
    flex: 1,
    marginHorizontal: 24,
    fontSize: 1,
    lineHeight: 0,
    backgroundColor: colors.palette.transparent,
    color: colors.palette.transparent
  } as TextStyle,

  TextOutput: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  } as TextStyle,

  TimerText: {
    marginLeft: 4,
    color: colors.palette.blue04,
    fontFamily: fonts.semibold,
    fontSize: 12
  } as TextStyle,

  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  OtpContainer: {
    height: 96,
    marginHorizontal: 7,
    marginTop: 20,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
    width: BUTTON_WIDTH,
    paddingTop: 12
  } as ViewStyle,

  KeyboardView: {
    flex: 1
  } as ViewStyle,

  ScreenHeaderContainer: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  OTPTitle: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.grey646
  } as TextStyle,

  OtpNumberViewText: {
    color: colors.palette.blue04,
    fontSize: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  NumberViewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 10
  } as ViewStyle,

  EditText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    marginLeft: 8,
    color: colors.palette.blue04,
    textDecorationStyle: 'solid',
    textDecorationLine: 'underline'
  } as TextStyle
})
