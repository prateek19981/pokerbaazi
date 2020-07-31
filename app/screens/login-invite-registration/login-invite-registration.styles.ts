import {StyleSheet, TextStyle, ViewStyle} from 'react-native'
import { palette } from '../../theme/palette'

export default StyleSheet.create({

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
    color: palette.grey_57,
  } as TextStyle,

  LoginTextTwo: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.black_27,
    textAlign: 'right'
  } as TextStyle,

  RegisterButtonText: {
    fontSize: 16,
    color: palette.white,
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
  } as ViewStyle,

  RegistrationBonusTextTwo: {
    lineHeight: 20,
    color: palette.grey_90,
    fontSize: 10,
  } as ViewStyle,

  RegistrationButton: {
    marginHorizontal: 10,
    marginTop: 25,
    backgroundColor: palette.blue_04,
    borderRadius: 5,
  } as ViewStyle,

  ScrollViewStyle: {
    flexGrow: 1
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

  Wrapper: {
    flex: 1,
    backgroundColor: palette.grey_FA,
  } as ViewStyle,

  Fill: {
    flex: 1
  },

  HitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  },

  ScrollContainer: {
    flexGrow: 1
  },

  TNCBtnContainer: {
    alignSelf: 'center',
    marginHorizontal: 20,
    marginVertical: 9,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  ErrorText: {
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
