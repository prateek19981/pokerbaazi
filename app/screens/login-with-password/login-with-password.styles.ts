import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../../utils/colors'

export default StyleSheet.create({
  CardViewParentView: {
    marginTop: 13,
  } as ViewStyle,

  ContactText: {
    color: Color.BLUE_01,
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  EmailText: {
    color: Color.GREY_71,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: 'FiraSans-Regular',
    marginLeft: 10,
  } as TextStyle,

  ForgetPasswordText: {
    color: Color.BLACK_30,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: 'FiraSans-Medium',
  } as TextStyle,

  ForgotPasswordView: {
    alignSelf: 'center',
    paddingHorizontal: 18,
    marginTop: 18
  } as ViewStyle,

  FormContainer: {
    justifyContent: 'center',
  } as ViewStyle,

  HelpContactUsView: {
    justifyContent: 'center',
    marginTop: 30,
    flexDirection: 'row',
    alignSelf: 'center',
    width: 124,
  } as ViewStyle,

  HelpText: {
    color: Color.GREY_9B,
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  InputContainer: {
    justifyContent: 'center',
    marginTop: 8,
  } as ViewStyle,

  InputText: {
    height: 30,
    borderColor: Color.GREY_36,
    borderBottomWidth: 1,
    color: Color.GREY_36,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  LoginHeaderStyle: {
    zIndex: 1010,
    elevation: 100,
  } as ViewStyle,

  LoginText: {
    color: Color.BLUE_01,
    fontSize: 14,
    lineHeight: 14,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  LoginView: {
    marginVertical: 16
  } as ViewStyle,

  LoginWithPhoneView: {
    alignSelf: 'center',
    paddingHorizontal: 20,
    marginTop: 19,
  } as ViewStyle,

  MiddleContainer: {
    flex: 1,
  } as ViewStyle,

  NextButtonContainer: {
    marginHorizontal: 10,
    borderRadius: 5,
    height: 50,
    backgroundColor: Color.BLUE_04,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextText: {
    color: Color.WHITE,
    fontFamily: 'FiraSans-Regular',
    fontSize: 16,
    lineHeight: 19,
  } as TextStyle,

  ScrollViewStyle: {
    flexGrow: 1
  } as ViewStyle,

  TopContainer: {
    backgroundColor: Color.WHITE,
    borderRadius: 6,
    marginHorizontal: 20,
  } as ViewStyle,

  Wrapper: {
    backgroundColor: Color.GREY_FAB,
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  scrollContainer: {
    flexGrow: 1
  }
})
