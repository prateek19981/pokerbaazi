import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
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
    color: colors.palette.grey90,
  } as TextStyle,

  ContactTextTwo: {
    paddingLeft: 2,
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

  FacebookText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black,
    marginHorizontal: 7,
  } as TextStyle,

  Form: {
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 24,
  } as ViewStyle,

  GoogleButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',

    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.23,
    // shadowRadius: 2.62,
    //
    // elevation: 7,
  } as ViewStyle,

  GoogleCardViewContainer: {
    flex: 1,
    height: 35,
    borderColor: colors.palette.greyE2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,

    backgroundColor: colors.palette.white,

    // shadowColor: colors.palette.shadowColor,
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 4.5,
  } as ViewStyle,

  GoogleText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black,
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
    fontFamily: fonts.regular,
    color: colors.palette.grey57,
  } as TextStyle,

  LoginTextTwo: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.black27,
  } as TextStyle,

  OptionDivider: {
    color: colors.palette.grey71,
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

  Input: {
    marginTop: 13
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
    color: colors.palette.grey47,
  } as TextStyle,

  TermsTextTwo: {
    fontFamily: fonts.medium,
    color: colors.palette.grey47,
  } as TextStyle,

  TNCButton: {
    paddingVertical: 16,
    marginVertical: 9,
    alignSelf: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyFA,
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
    flex: 1,
  },
})
