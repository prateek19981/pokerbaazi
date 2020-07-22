import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../../utils/colors'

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
    color: Color.BLUE_01,
    fontFamily: 'FiraSans-Regular',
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
    backgroundColor: Color.TRANSPARENT,
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 8,
    borderLeftColor: Color.TRANSPARENT,
    borderRightColor: Color.TRANSPARENT,
    borderBottomColor: Color.GREY_36,
    transform: [{rotate: '180deg'}],
    margin: 0,
    marginLeft: 8,
  } as TextStyle,

  EnterText: {
    color: Color.GREY_9B,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  EnterTextView: {
    alignItems: 'center',
    marginTop: 13,
    marginBottom: 21,
  } as ViewStyle,

  ErrorText: {
    color: Color.RED_AE,
    fontSize: 10,
    lineHeight: 18,
    fontFamily: 'FiraSans-Regular',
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
    color: Color.GREEN_00,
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
    color: Color.GREY_9B,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  NoOtpText: {
    fontSize: 12,
    color: Color.GREY_8B,
    fontFamily: 'FiraSans-Regular',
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
    color: Color.BLACK,
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
  } as TextStyle,

  OutputView: {
    height: 32,
    width: 32,
    backgroundColor: Color.WHITE,
    borderColor: Color.GREY_BF,
    borderWidth: 1,
    justifyContent: 'center',
  } as ViewStyle,

  PasteText: {
    backgroundColor: Color.GREY_36,
    borderRadius: 2,
    padding: 5,
  } as TextStyle,

  ResendOtpText: {
    fontSize: 12,
    color: Color.BLUE_01,
    fontFamily: 'FiraSans-Regular',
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
    backgroundColor: Color.TRANSPARENT,
    color: Color.TRANSPARENT,
  } as TextStyle,

  TextOutput: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  } as TextStyle,

  TimerText: {
    color: Color.RED_C2,
    fontFamily: 'FiraSans-Regular',
    fontSize: 12,
  } as TextStyle,

  TimerView: {
    width: 70,
    flexDirection: 'row',
  } as ViewStyle,

  TouchableText: {} as TextStyle,
  Wrapper: {
    backgroundColor: Color.WHITE,
    flex: 1,
  } as ViewStyle,

  loginHeader: {
    zIndex: 1000,
  },

  otpContainer: {
    backgroundColor: Color.WHITE,
    height: 96,
    marginHorizontal: 7,
    marginTop: 20
  },

  scrollContainer: {
    flexGrow: 1
  }
})
