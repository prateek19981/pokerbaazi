import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ContactContainer: {
    alignItems: 'center',
    marginTop: 48,
  } as ViewStyle,

  CardPosition: {
    marginRight: 10,
  } as TextStyle,

  LoginTextPosition: {
    textAlign: 'right',
  } as TextStyle,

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
    fontFamily: fonts.regular,
    color: colors.palette.blue01,
  } as TextStyle,

  SignUpCodeButton: {
    marginTop: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'center'
  } as TextStyle,

  SignUpCode: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue01,
  } as TextStyle,

  ErrorText: {
    paddingLeft: 2,
    fontSize: 10,
    color: colors.palette.redAE,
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
    borderColor: colors.palette.greyE2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,

  Form: {
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 24,
    paddingBottom: 10,
  } as ViewStyle,

  KeyboardAvoidingViewStyle: {
    flex: 1,
    justifyContent: 'flex-end',
  } as ViewStyle,

  LoginContainer: {
    flex: 1,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingVertical: 14,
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
  } as TextStyle,

  OptionDivider: {
    color: isDark ? colors.palette.whiteEA : colors.palette.grey71,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center',
  } as TextStyle,

  RegisterButtonText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    lineHeight: 30,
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

  RegistrationButton: {
    marginHorizontal: 10,
    marginTop: 25,
    backgroundColor: colors.palette.blue04,
    borderRadius: 5,
  } as ViewStyle,

  TermsTextOne: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey47,
  } as TextStyle,

  TermsTextTwo: {
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey47,
  } as TextStyle,

  TNCButton: {
    paddingVertical: 8,
    marginVertical: 9,
    alignSelf: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  HitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  },

  ContentContainer: {
    flexGrow: 1,
  },

  TitleContainer: {
    flexDirection: 'row',
    paddingTop: 22,
    paddingHorizontal: 26
  },

  TitleImage: {
    height: 40,
    width: 40,
  },

  TitleTextContainer: {
    marginLeft: 12,
    justifyContent: 'space-between'
  },

  TitleText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontSize: 18
  },

  SubTitleText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.grey90,
    fontSize: 10
  },

  ErrorTextForTextInput: {
    marginHorizontal: 10,
    marginTop: 5,
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.redFF,
  } as TextStyle,

  TextInput: {
    height: 60,
    backgroundColor: colors.palette.transparent,
    fontSize: 14,
  },
  KeyboardView: {
    flex: 1
  },
  Input: {
    marginTop: 13
  } as ViewStyle
})
