import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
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
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey90,
  } as TextStyle,

  ContactTextTwo: {
    paddingLeft: 2,
    fontSize: 12,
    color: colors.palette.blue01,
  } as TextStyle,

  Form: {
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
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey57,
  } as TextStyle,

  LoginTextTwo: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    textAlign: 'right',
  } as TextStyle,

  RegistrationButtonContainer: {
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
  } as ViewStyle,

  RegistrationButtonContainerDisabled: {
    borderRadius: 5,
    height: 50,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.greyEB,
    justifyContent: 'center',
  } as ViewStyle,

  RegisterButtonText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    lineHeight: 30,
  } as TextStyle,

  RegistrationBonusContainer: {
    flexDirection: 'row',
    marginTop: 25,
    marginLeft: 26,
    alignItems: 'center',
  } as ViewStyle,

  RegistrationBonusTextContainer: {
    paddingLeft: 10,
  } as ViewStyle,

  RegistrationBonusTextOne: {
    lineHeight: 20,
    fontFamily: fonts.regular,
    fontSize: 18,
    color: colors.inverseBlackWhiteColor
  } as ViewStyle,

  RegistrationBonusTextTwo: {
    lineHeight: 20,
    color: colors.palette.grey90,
    fontFamily: fonts.regular,
    fontSize: 10,
  } as ViewStyle,

  RegistrationButton: {
    marginHorizontal: 10,
    marginTop: 25,
    backgroundColor: colors.palette.blue04,
    borderRadius: 5,
  } as ViewStyle,

  ScrollViewStyle: {
    flexGrow: 1,
  } as ViewStyle,

  TermsTextOne: {
    textAlign: 'center',
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey47,
  } as TextStyle,

  TermsTextTwo: {
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey47,
  } as TextStyle,

  Wrapper: {
    flex: 1,
    backgroundColor: colors.palette.greyFA,
  } as ViewStyle,

  KeyboardView: {
    flex: 1
  },

  ContentContainer: {
    flexGrow: 1,
  },

  HitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  },

  ScrollContainer: {
    flexGrow: 1,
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
    color: colors.palette.redFF,
  } as TextStyle,

  TextInput: {
    height: 60,
    backgroundColor: colors.palette.transparent,
    fontSize: 14,
  },
  Input: {
    marginTop: 13
  } as ViewStyle
})
