import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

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

  Form: {
    paddingHorizontal: 10,
    paddingTop: 20,
    marginHorizontal: 20,
    marginTop: 24
  } as ViewStyle,

  PasswordStrength: {
    fontSize: 10,
    color: colors.palette.redFF,
    marginLeft: 10
  } as TextStyle,

  MT16: {
    marginTop: 16,
  } as ViewStyle,

  PasswordStrengthMeter: {
    marginTop: 16,
    paddingHorizontal: 10,
    marginBottom: 5,
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  PasswordStrengthProgress: {
    display: 'flex',
    flex: 8,
    height: 2,
  },

  PasswordStrengthStatus: {
    display: 'flex',
    fontSize: 10,
    color: colors.palette.redD5,
    textTransform: 'capitalize',
    flex: 2,
  } as TextStyle,

  ContainerPasswordStrength: {
    flexDirection: 'row',
    marginHorizontal: 10,
    marginTop: 10,
    justifyContent: 'space-between'
  } as ViewStyle,

  ContentPasswordHeader: {
    alignSelf: 'center',
    fontSize: 18,
    fontFamily: fonts.regular
  } as TextStyle,

  ContentPasswordSymbol: {
    alignSelf: 'center',
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle,

  ChangeButtonContainer: {
    marginVertical: 18,
    paddingLeft: 10,
    paddingRight: 6
  } as ViewStyle,

  ChangeButton: {
    paddingTop: 9,
    paddingBottom: 8,
    backgroundColor: colors.palette.blue04,
    borderRadius: 10,
    height: 50
  } as ViewStyle,

  ButtonRadius: {
    borderRadius: 10
  } as ViewStyle,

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

  ChangeButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 22
  } as TextStyle,

  PasswordFailureText: {
    fontSize: 12,
    color: colors.palette.grey9E,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 25,
    marginHorizontal: 19
  } as TextStyle,

  MiddleContainer: {
    marginTop: 21,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  EnterText: {
    color: colors.palette.grey9B,
    fontSize: 12,
    lineHeight: 14,
    marginBottom: 15,
    paddingLeft: 12,
    display: 'none'
  } as TextStyle,

  OtpContainer: {
    marginTop: 16,
  },

  labelStyle: {
    alignSelf: 'flex-start',
    paddingLeft: 15,
  },

  NoOtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey8B,
  } as TextStyle,

  TimerText: {
    color: colors.palette.redC2,
    fontFamily: fonts.regular,
    fontSize: 12,
  } as TextStyle,

  TimerView: {
    width: 70,
    flexDirection: 'row',
  } as ViewStyle,

  ResendOtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue01,
  } as TextStyle,
})
