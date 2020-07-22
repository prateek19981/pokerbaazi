import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../../utils/colors'

export default StyleSheet.create({
  BtnStyle: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  },
  ContactTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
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
  Form: {
    backgroundColor: Color.WHITE,
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 24,
  } as ViewStyle,
  FormControl: {
    paddingHorizontal: 10,
  } as ViewStyle,
  LoginContainer: {
    flex: 1,
    flexDirection: 'column-reverse',
    marginHorizontal: 20,
    alignItems: 'flex-end',
    paddingBottom: 14,
  } as ViewStyle,
  LoginHeaderStyle: {
    zIndex: 1000,
  } as ViewStyle,
  LoginTextOne: {
    fontSize: 13,
    fontFamily: 'FiraSans-Regular',
    color: Color.GREY_57,
  } as TextStyle,
  LoginTextTwo: {
    fontSize: 14,
    fontFamily: 'FiraSans-Medium',
    color: Color.BLACK_27,
    textAlign: 'right'
  } as TextStyle,
  RegisterButtonText: {
    fontSize: 16,
    fontFamily: 'FiraSans-Regular',
    color: Color.WHITE,
    textAlign: 'center',
    lineHeight: 50,
  } as TextStyle,
  RegistrationBonusContainer: {
    flexDirection: 'row',
    marginTop: 25,
    marginLeft: 26,
  } as ViewStyle,
  RegistrationBonusTextContainer: {
    paddingLeft: 10,
  } as ViewStyle,
  RegistrationBonusTextOne: {
    lineHeight: 20,
    fontSize: 18,
    fontFamily: 'FiraSans-Regular',
  } as ViewStyle,
  RegistrationBonusTextTwo: {
    lineHeight: 20,
    color: Color.GREY_90,
    fontSize: 10,
    fontFamily: 'FiraSans-Regular',
  } as ViewStyle,
  RegistrationButton: {
    marginHorizontal: 10,
    marginTop: 25,
    backgroundColor: Color.BLUE_04,
    borderRadius: 5,
  } as ViewStyle,
  ScrollViewStyle: {
    flexGrow: 1
  } as ViewStyle,
  TermsTextOne: {
    textAlign: 'center',
    fontSize: 10,
    color: Color.GREY_47,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,
  TermsTextTwo: {
    fontFamily: 'FiraSans-Medium',
    color: Color.GREY_47,
  } as TextStyle,
  Wrapper: {
    flex: 1,
    backgroundColor: Color.GREY_FAB,
  } as ViewStyle,
  fill: {
    flex: 1
  },
  headerContainer: {
    zIndex: 1000
  },
  hitSlop: {bottom: 5, left: 5, right: 5, top: 5},
  scrollContainer: {
    flexGrow: 1
  },
  tNCBtnContainer: {
    alignSelf: 'center',
    marginHorizontal: 20,
    marginVertical: 9,
    paddingHorizontal: 20,
    paddingVertical: 16,
  }
})
