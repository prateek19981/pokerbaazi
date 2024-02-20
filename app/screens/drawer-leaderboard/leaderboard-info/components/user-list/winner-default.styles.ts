import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  AvatarImg: {
    height: '100%',
    width: '100%'
  } as ViewStyle,

  AvatarInfo: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 250,
    width: '100%',
  } as ViewStyle,

  Avatar: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '25%',
    marginTop: 70
  } as ViewStyle,

  AvatarInner: {
    alignItems: 'center'
  } as ViewStyle,

  AvatarContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AvatarImage: {

  } as ViewStyle,

  PointsText: {
    fontSize: 10,
    color: colors.dim,
    fontFamily: fonts.regular,
  } as TextStyle,

  TimeText: {
    fontSize: 12,
    color: colors.background,
    fontFamily: fonts.regular,
  } as TextStyle,

  CountDownTimeText: {
    fontSize: 12,
    color: colors.background,
    fontFamily: fonts.bold
  } as TextStyle,

  NameText: {
    fontSize: 10,
    color: colors.text,
    fontFamily: fonts.semibold,
    paddingVertical: 2,
    marginTop: 10
  } as TextStyle,

  PrizeText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    marginLeft: 5,
    includeFontPadding: false,
    color: colors.palette.white,
    paddingVertical: 2,
    textAlign: 'center'
  } as TextStyle,

  PreviousIconContainer: {
    padding: 3,
    backgroundColor: colors.background,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
    marginHorizontal: 5,
  } as ViewStyle,

  NextIconContainer: {
    padding: 3,
    backgroundColor: colors.background,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
    transform: [{ rotate: '180deg' }],
  } as ViewStyle,

  ButtonsContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    left: 15,
    right: 15,
    top: 80,
  } as ViewStyle,

  LeaderboardUpdateView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 24,
    width: 24,
    borderRadius: 10,
    position: 'absolute',
    top: 10,
    left: 10,
  } as ViewStyle,

  TimeContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: colors.palette.redA80,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    padding: 5,
  } as ViewStyle,

  Podium: {
    marginBottom: -12,
    marginLeft: 14
  } as ViewStyle,

  AvatarLottieContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  GlowContainer: {
    position: 'absolute'
  } as ViewStyle,

  InfoIconContainer: {
    margin: 8,
    alignSelf: 'flex-start'
  } as ViewStyle
})
