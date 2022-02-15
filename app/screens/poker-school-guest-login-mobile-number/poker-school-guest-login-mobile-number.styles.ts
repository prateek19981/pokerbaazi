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
    backgroundColor: colors.palette.white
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
    height: 62,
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

  WelcomeText: {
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

  NextButtonContainer: {
    marginTop: 20,
    marginHorizontal: 10
  } as ViewStyle,

  NextButton: {
    borderRadius: 10,
    height: 50,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 22
  } as TextStyle,

  BottomNavigationContainer: {
    flexGrow: 1,
  } as ViewStyle,

  EmailUserNameNavigation: {
    alignSelf: 'center',
    marginTop: 49,
    paddingHorizontal: 20,
  } as ViewStyle,

  EmailUserNameText: {
    color: colors.palette.blue28,
    fontSize: 14,
    lineHeight: 24,
  } as TextStyle,

  NeedHelpContactNavigation: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 28,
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
    color: colors.palette.blue28,
    lineHeight: 24
  } as TextStyle,

  RegisterNavigation: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column-reverse',
    paddingBottom: 14,
  } as ViewStyle,

  RegisterHitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  } as Insets,

  NotMemberText: {
    fontWeight: '400',
    fontSize: 15,
    color: colors.palette.grey41,
    marginRight: 18,
    lineHeight: 18
  } as TextStyle,

  RegisterText: {
    fontWeight: '700',
    fontSize: 14,
    color: colors.palette.grey61,
    marginRight: 18,
    lineHeight: 22,
    textAlign: 'center',
    fontFamily: fonts.bold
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
