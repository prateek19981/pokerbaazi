import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import { palette } from '../../theme/palette'

export default StyleSheet.create({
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
    color: palette.blue_01,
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
    backgroundColor: palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 8,
    borderLeftColor: palette.transparent,
    borderRightColor: palette.transparent,
    borderBottomColor: palette.grey_36,
    transform: [{rotate: '180deg'}],
    margin: 0,
    marginLeft: 8,
  } as TextStyle,

  EnterText: {
    color: palette.grey_9B,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  EnterTextView: {
    alignItems: 'center',
    marginTop: 13,
    marginBottom: 21,
  } as ViewStyle,

  ErrorText: {
    color: palette.red_AE,
    fontSize: 10,
    lineHeight: 18,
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
    top: '51%',
    width: '100%',
    height: 32,
    color: palette.green_00,
    lineHeight: 1,
    fontSize: 1,
    zIndex: 100,
  } as ViewStyle,

  MiddleContainer: {
    marginTop: 21,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  NeedHelpText: {
    fontSize: 12,
    color: palette.grey_9B,
  } as TextStyle,

  NoOtpText: {
    fontSize: 12,
    color: palette.grey_8B,
  } as TextStyle,

  NumberView: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  OtpInputContainer: {
    flex: 1,
  } as ViewStyle,

  OtpNumberView: {
    alignItems: 'center',
    marginTop: 27,
  } as ViewStyle,

  OutputText: {
    color: palette.black,
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
  } as TextStyle,

  OutputView: {
    height: 32,
    width: 32,
    backgroundColor: palette.white,
    borderColor: palette.grey_BF,
    borderWidth: 1,
    justifyContent: 'center',
  } as ViewStyle,

  PasteText: {
    backgroundColor: palette.grey_36,
    borderRadius: 2,
    padding: 5,
  } as TextStyle,

  ResendOtpText: {
    fontSize: 12,
    color: palette.blue_01,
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
    backgroundColor: palette.transparent,
    color: palette.transparent,
  } as TextStyle,

  TextOutput: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  } as TextStyle,

  TimerText: {
    color: palette.red_C2,
    fontSize: 12,
  } as TextStyle,

  TimerView: {
    width: 70,
    flexDirection: 'row',
  } as ViewStyle,

  TouchableText: {} as TextStyle,

  Wrapper: {
    backgroundColor: palette.white,
    flex: 1,
  } as ViewStyle,

  loginHeader: {
    zIndex: 1000,
  },

  otpContainer: {
    backgroundColor: palette.white,
    height: 96,
    marginHorizontal: 7,
    marginTop: 20,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },

  scrollContainer: {
    flexGrow: 1
  }
})
