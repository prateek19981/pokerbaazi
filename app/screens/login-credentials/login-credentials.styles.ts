import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../../utils/colors'

export const loginCredentialsStyles = StyleSheet.create({
  BtnStyle: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  },

  CardWrapper: {
    backgroundColor: Color.WHITE,
    borderRadius: 6,
    marginTop: 13,
    marginHorizontal: 20,
  } as ViewStyle,

  ContactTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 50,
    width: 124,
    alignSelf: 'center',
  } as ViewStyle,

  ContactTextOne: {
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    color: Color.GREY_90,
  } as TextStyle,

  ContactTextTwo: {
    paddingLeft: 2,
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    color: Color.BLUE_01,
  } as TextStyle,

  FacebookButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FacebookCardViewContainer: {
    flex: 1,
    marginLeft: 10,
    marginRight: 15,
    height: 35,
    borderColor: Color.GREY_E2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,

  FacebookLoginButton: {
    flex: 1,
    marginLeft: 10,
    marginRight: 15,
    flexDirection: 'row',
    height: 35,
    borderColor: Color.GREY_E2,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: Color.WHITE,
  } as ViewStyle,

  FacebookText: {
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    color: Color.BLACK,
    marginHorizontal: 7,
  } as TextStyle,

  GoogleButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    width: '100%',
    height: '100%',
  } as ViewStyle,

  GoogleCardViewContainer: {
    flex: 1,
    height: 35,
    borderColor: Color.GREY_E2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 4,
  } as ViewStyle,

  GoogleSignInButton: {
    flex: 1,
    flexDirection: 'row',
    height: 35,
    borderColor: Color.GREY_E2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 4,
    backgroundColor: Color.TRANSPARENT,
  } as ViewStyle,

  GoogleText: {
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    color: Color.BLACK,
    marginHorizontal: 7,
  } as TextStyle,

  KeyboardAvoidingViewStyle: {
    flex: 1,
  } as ViewStyle,

  LoginButtonAndFieldWrapper: {
    marginHorizontal: 10,
  } as ViewStyle,

  LoginButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 13,
    marginLeft: 10,
  } as ViewStyle,

  LoginButtonWrapper: {
    marginTop: 12,
    marginBottom: 22
  } as ViewStyle,

  LoginHeaderStyle: {
    zIndex: 1000,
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
  } as TextStyle,

  NotMemberText: {
    fontFamily: 'FiraSans-Regular',
    fontSize: 13,
    color: Color.GREY_57,
    marginRight: 18,
  } as TextStyle,

  OptionDivider: {
    color: Color.GREY_71,
    fontFamily: 'FiraSans-Regular',
    fontSize: 12,
    textAlign: 'center',
  } as TextStyle,

  RegisterContainer: {
    flex: 1,
    alignItems: 'flex-end',
    flexDirection: 'column-reverse',
    paddingBottom: 14,
  } as ViewStyle,

  RegisterText: {
    fontFamily: 'FiraSans-Medium',
    fontSize: 14,
    color: Color.BLACK_27,
    marginRight: 18,
    lineHeight: 20,
    textAlign: 'right'
  } as TextStyle,

  ScrollViewContentStyle: {
    flexGrow: 1,
  } as ViewStyle,

  UsernameTextInput: {
    borderBottomWidth: 1,
    borderBottomColor: Color.GREY_DB,
    height: 35,
  } as TextStyle,

  fill: {
    flex: 1
  },

  loginBtnContainer: {
    marginBottom: 22,
    marginTop: 12
  },

  loginHeader: {
    zIndex: 1000,
  },

  marginH10: {
    marginHorizontal: 10,
  },

  parentContainer: {
    backgroundColor: Color.GREY_FAB,
    flex: 1
  },

  registerBtnHitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5
  },

  scrollContainer: {
    flexGrow: 1
  }
})
