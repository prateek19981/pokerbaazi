import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  AvatarInfo: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 250,
    width: '100%',
  },
  Avatar: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '25%',
    marginTop: 70
  },
  AvatarInner: {
    alignItems: 'center'
  },
  AvatarContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  AvatarImage: { },
  PointsText: {
    fontSize: 10,
    color: colors.dim,
    fontFamily: fonts.regular,
  },
  TimeText: {
    fontSize: 12,
    color: colors.background,
    fontFamily: fonts.regular,
  },
  CountDownTimeText: {
    fontSize: 12,
    color: colors.background,
    fontFamily: fonts.bold
  },
  Nametext: {
    fontSize: 10,
    color: colors.text,
    fontFamily: fonts.semibold,
    paddingVertical: 2,
    marginTop: 10
  },
  PrizeText: {
    fontFamily: fonts.bold,
    fontSize: 16,
    marginLeft: 5,
    includeFontPadding: false,
    color: colors.palette.white,
    paddingVertical: 2,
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
  },
  LeaderboardUpdateView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: colors.palette.purple26B,
    height: 24,
    width: 24,
    borderRadius: 10,
    position: 'absolute',
    top: 10,
    left: 10,
  },
  TimeContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: colors.palette.redA80,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    padding: 5,
  },
  Podium: {
    marginBottom: -12,
    marginLeft: 14
  },
  AvatarLottieContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  GlowContainer: {
    position: 'absolute'
  },
  InfoIconContainer: {
    margin: 8,
    alignSelf: 'flex-start'
  }
})
