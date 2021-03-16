import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    // backgroundColor: colors.palette.greyFE,
  } as ViewStyle,

  BackgroundImageContainer: {
    width: '100%',
    height: '100%',
    flex: 1,
  } as ImageStyle,

  LoginTextPosition: {
    textAlign: 'right',
  } as ViewStyle,

  UserInfoContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  } as ViewStyle,

  TopContainer: {
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  LogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
  } as ViewStyle,

  PokerBaaziImage: {
    height: 63,
    width: 72,
  } as ImageStyle,

  PokerBaaziText: {
    color: colors.palette.grey47,
    fontSize: 21,
    fontFamily: fonts.medium,
  } as TextStyle,

  IndiaKhelgaText: {
    color: colors.palette.white,
    fontFamily: fonts.italic,
    fontSize: 16,
    marginTop: 26,
  } as TextStyle,

  MiddleContainer: {
    flexGrow: 1,
    height: null,
    width: '100%',
    alignItems: 'center',
  } as ViewStyle,

  Gradient: {
    height: 48,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  PlayerIcon: {
    resizeMode: 'contain',
    height: '75%',
    width: '100%',
    marginLeft: 0,
  } as ImageStyle,

  BottomContainer: {
    height: 120,
    position: 'absolute',
    bottom: 14,
    right: 0,
    left: 0,
  } as ViewStyle,

  ButtonStyle: {
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 5,
  } as TextStyle,

  RegisterText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 16,
  } as TextStyle,

  ParentTextView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  } as ViewStyle,

  FriendText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black27,
    marginLeft: 20,
  } as TextStyle,

  UserText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black27,
    marginRight: 20,
  } as TextStyle,

  CodeText: {
    fontSize: 14,
    color: colors.palette.black27,
    marginLeft: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  LoginText: {
    fontSize: 14,
    color: colors.palette.black27,
    marginRight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  LoginContainer: {
    flex: 1,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  } as ViewStyle,

  LoginTextOne: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  LoginTextTwo: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,

  HitSlop: {
    top: 5,
    bottom: 5,
    right: 5,
    left: 5,
  },
})
