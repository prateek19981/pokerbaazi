import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../../utils/colors'

export default StyleSheet.create({
  ContactContainer: {
    alignItems: 'center',
    marginTop: 48,
  } as ViewStyle,
  ContactTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
    width: 124,
    alignSelf: 'center',
    // marginBottom: 228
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
  ErrorText: {
    paddingLeft: 2,
    fontSize: 10,
    fontFamily: 'FiraSans-Regular',
    color: Color.RED_AE,
  } as TextStyle,
  FacebookButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  FacebookCardViewContainer: {
    flex: 1,
    marginRight: 15,
    height: 35,
    borderColor: Color.GREY_E2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,
  FacebookText: {
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    color: Color.BLACK,
    marginHorizontal: 7,
  } as TextStyle,
  Form: {
    backgroundColor: Color.WHITE,
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 24,
  } as ViewStyle,
  GoogleButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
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
    borderRadius: 4,
  } as ViewStyle,
  GoogleText: {
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
    color: Color.BLACK,
    marginHorizontal: 7,
  } as TextStyle,
  KeyboardAvoidingViewStyle: {
    flex: 1,
    justifyContent: 'flex-end',
  } as ViewStyle,
  LoginButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginVertical: 13,
  } as ViewStyle,
  LoginContainer: {
    flex: 1,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  } as TextStyle,
  OptionDivider: {
    color: Color.GREY_71,
    fontFamily: 'FiraSans-Regular',
    fontSize: 12,
    textAlign: 'center',
  } as TextStyle,
  RegisterButtonText: {
    fontSize: 16,
    fontFamily: 'FiraSans-Regular',
    color: Color.WHITE,
    textAlign: 'center',
    lineHeight: 50,
  } as TextStyle,
  RegistrationButton: {
    marginHorizontal: 10,
    marginTop: 25,
    backgroundColor: Color.BLUE_04,
    borderRadius: 5,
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
    flex: 1,
  },
  hitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  },
  scrollViewContentContainer: {
    flexGrow: 1,
  },
})
