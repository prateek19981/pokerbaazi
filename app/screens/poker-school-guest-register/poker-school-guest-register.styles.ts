import { ImageStyle, Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyFA,
  } as ViewStyle,

  KeyboardContainer: {
    flex: 1
  } as ViewStyle,

  ScrollContainer: {
    flexGrow: 1,
  } as ViewStyle,

  ScreenContainer: {
    flex: 1,
    zIndex: 1
  } as ViewStyle,

  PokerSchoolLogoTextContainer: {
    marginTop: 48,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  PokerSchoolLogo: {
    height: 56,
    width: 56,
  } as ImageStyle,

  PokerSchoolTextContainer: {
    justifyContent: 'center',
    marginLeft: 8
  } as ViewStyle,

  PokerSchoolText: {
    fontFamily: fonts.regular,
    fontWeight: '700',
    fontSize: 16,
    lineHeight: 20,
    color: colors.palette.black00
  } as TextStyle,

  PokerSchoolSubText: {
    fontFamily: fonts.regular,
    fontWeight: '300',
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black00
  } as TextStyle,

  FirstGameText: {
    marginTop: 8,
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 24,
    textAlign: 'center',
    color: colors.palette.grey999
  } as TextStyle,

  InputContainer: {
    marginTop: 40,
    marginHorizontal: 32,
  } as ViewStyle,

  PasswordInputContainer: {
    marginVertical: 20
  } as ViewStyle,

  RegistrationButtonContainer: {
    marginTop: 6,
    marginHorizontal: 10,
  } as ViewStyle,

  RegistrationButton: {
    borderRadius: 10,
    height: 50,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
  } as ViewStyle,

  RegisterButtonText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '400',
    textAlign: 'center',
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  TNCNavigation: {
    marginTop: 28,
    alignSelf: 'center',
  } as ViewStyle,

  TermsTextOne: {
    fontSize: 10,
    lineHeight: 22,
    fontWeight: '500',
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.palette.grey61,
  } as TextStyle,

  TermsTextTwo: {
    fontSize: 12,
    lineHeight: 22,
    fontWeight: '500',
    fontFamily: fonts.regular,
    textAlign: 'center',
    color: colors.palette.grey61,
  } as TextStyle,

  NeedHelpContactNavigation: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 56,
    width: 124,
  } as ViewStyle,

  NeedHelpText: {
    fontSize: 12,
    color: colors.palette.grey90,
    lineHeight: 24
  } as TextStyle,

  ContactUsText: {
    paddingLeft: 2,
    fontSize: 12,
    color: colors.palette.blue2D,
    lineHeight: 24
  } as TextStyle,

  LoginContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingVertical: 14,
  } as ViewStyle,

  HitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  } as Insets,

  LoginTextOne: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.palette.grey41,
  } as TextStyle,

  LoginTextTwo: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: fonts.bold,
    color: colors.palette.grey61,
    textAlign: 'center',
  } as TextStyle,

  TopLeftBGImage: {
    position: 'absolute',
    top: 0,
    width: 70,
    height: 133,
  } as ImageStyle,

  BottomRightBGImage: {
    position: 'absolute',
    bottom: 0,
    right: -23,
    width: 409,
    height: 409,
  } as ImageStyle,
})
