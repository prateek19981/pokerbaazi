import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import { palette } from '../../theme/palette'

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
  } as ViewStyle,

  ContactTextOne: {
    fontSize: 12,
    color: palette.grey_90,
  } as TextStyle,

  ContactTextTwo: {
    paddingLeft: 2,
    fontSize: 12,
    color: palette.blue_01,
  } as TextStyle,

  ErrorText: {
    paddingLeft: 2,
    fontSize: 10,
    color: palette.red_AE,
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
    borderColor: palette.grey_E2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,

  FacebookText: {
    fontSize: 12,
    color: palette.black,
    marginHorizontal: 7,
  } as TextStyle,

  Form: {
    backgroundColor: palette.white,
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 24,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  } as ViewStyle,

  GoogleButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: '100%',

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 7,
  } as ViewStyle,

  GoogleCardViewContainer: {
    flex: 1,
    height: 35,
    borderColor: palette.grey_E2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,

  GoogleText: {
    fontSize: 12,
    color: palette.black,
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
    color: palette.grey_57,
  } as TextStyle,

  LoginTextTwo: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.black_27,
  } as TextStyle,

  OptionDivider: {
    color: palette.grey_71,
    fontSize: 12,
    textAlign: 'center',
  } as TextStyle,

  RegisterButtonText: {
    fontSize: 16,
    color: palette.white,
    textAlign: 'center',
    lineHeight: 50,
  } as TextStyle,

  RegistrationButton: {
    marginHorizontal: 10,
    marginTop: 25,
    backgroundColor: palette.blue_04,
    borderRadius: 5,
  } as ViewStyle,

  TermsTextOne: {
    textAlign: 'center',
    fontSize: 10,
    color: palette.grey_47,
  } as TextStyle,

  TermsTextTwo: {
    fontWeight: '600',
    color: palette.grey_47,
  } as TextStyle,

  TNCButton: {
    paddingVertical: 16,
    marginVertical: 9,
    alignSelf: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  Wrapper: {
    flex: 1,
    backgroundColor: palette.grey_FA,
  } as ViewStyle,

  HitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  },

  ScrollViewContentContainer: {
    flexGrow: 1,
  },

  ErrorTextForTextInput: {
    marginHorizontal: 10,
    marginTop: 5,
    fontSize: 10,
    color: palette.red_FF,
  } as TextStyle,

  TextInput: {
    height: 60,
    backgroundColor: palette.transparent,
    fontSize: 14,
  },
})
