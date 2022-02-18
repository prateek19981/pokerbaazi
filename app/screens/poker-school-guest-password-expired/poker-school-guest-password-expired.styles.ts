import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  KeyboardContainer: {
    flex: 1
  } as ViewStyle,

  Loader: {
    zIndex: 100,
    ...StyleSheet.absoluteFillObject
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
    marginHorizontal: 20,
    marginTop: 24
  } as ViewStyle,

  MT30: {
    marginTop: 30
  } as ViewStyle,

  ChangeButtonContainer: {
    marginVertical: 18,
    paddingLeft: 10,
    paddingRight: 6
  } as ViewStyle,

  ChangeButton: {
    paddingTop: 9,
    paddingBottom: 8,
    backgroundColor: colors.palette.blue04,
    borderRadius: 10
  } as ViewStyle,

  ChangeButtonText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 23
  } as TextStyle,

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
})
