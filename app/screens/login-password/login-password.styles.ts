import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { palette } from '../../theme/palette'

export default StyleSheet.create({
  CardViewParentView: {
    marginTop: 13,
  } as ViewStyle,

  ContactText: {
    color: palette.blue_01,
    fontSize: 12,
  } as TextStyle,

  EmailText: {
    color: palette.grey_71,
    fontSize: 12,
    lineHeight: 14,
    marginLeft: 10,
  } as TextStyle,

  ForgetPasswordText: {
    color: palette.black_30,
    fontSize: 12,
    lineHeight: 14,
    fontWeight: '600',
  } as TextStyle,

  ForgotPasswordView: {
    alignSelf: 'center',
    paddingHorizontal: 18,
    marginTop: 18,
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
    color: palette.grey_9B,
    fontSize: 12,
  } as TextStyle,

  InputContainer: {
    justifyContent: 'center',
    marginTop: 8,
  } as ViewStyle,

  InputText: {
    height: 30,
    borderColor: palette.grey_36,
    borderBottomWidth: 1,
    color: palette.grey_36,
    fontSize: 14,
    lineHeight: 17,
  } as TextStyle,

  LoginHeaderStyle: {
    zIndex: 1010,
    elevation: 100,
  } as ViewStyle,

  LoginText: {
    color: palette.blue_01,
    fontSize: 14,
    lineHeight: 14,
  } as TextStyle,

  LoginView: {
    marginBottom: 22,
    marginTop: 12,
    paddingHorizontal: 10,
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
    borderRadius: 5,
    height: 50,
    backgroundColor: palette.blue_04,
    justifyContent: 'center',
  } as ViewStyle,

  NextText: {
    color: palette.white,
    fontSize: 16,
  } as TextStyle,

  ScrollViewStyle: {
    flexGrow: 1,
  } as ViewStyle,

  TopContainer: {
    backgroundColor: palette.white,
    borderRadius: 6,
    marginHorizontal: 20,

    shadowColor: palette.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  } as ViewStyle,

  Wrapper: {
    backgroundColor: palette.grey_FA,
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  ErrorText: {
    marginTop: 5,
    fontSize: 10,
    color: palette.red_FF,
  } as TextStyle,

  TextInput: {
    marginTop: 20,
    backgroundColor: palette.transparent,
    fontSize: 14,
    color: palette.darkGrey,
    marginBottom: -10,
  },
})
