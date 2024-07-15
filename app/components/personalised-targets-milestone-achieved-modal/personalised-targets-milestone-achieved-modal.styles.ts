import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  TargetCoinImage: {
    width: 24,
    height: 24,
  } as ImageStyle,

  NotStartedPrizeContainer: {
    flexDirection: 'row',
    marginTop: 9,
    marginHorizontal: 15,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.palette.yellowFFD5,
    alignItems: 'center',
    width: 260,
    minWidth: 280,
    borderRadius: 4,
    backgroundColor: colors.palette.blue0B3,
    alignSelf: 'center',
  } as ViewStyle,

  ContentContainer: {
    height: Device.screenHeight,
    width: '100%',
    justifyContent: 'flex-end',
    paddingBottom: 100,
  } as ViewStyle,

  LottieContainer: {
    position: 'absolute',
    top: Device.tabBarHeight,
    bottom: 100,
    left: 0,
    right: 0,
    zIndex: 1,
  }as ViewStyle,

  Lottie: {
    width: '100%',
    height: '100%',
  },

  RewardIcon: {
    width: 24,
    height: 24,
  } as ImageStyle,

  StarIcon: {
    width: 12,
    height: 12
  } as ImageStyle,

  PrizeText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.white,
    marginLeft: 9,
    width: 260 - 30
  } as TextStyle,

  BgImage: {
    width: Device.windowWidth,
    borderRadius: 16,
  } as ImageStyle,

  ImageContainer: {
    paddingHorizontal: 32,
    paddingVertical: 17,
    paddingTop: 34,
  } as ViewStyle,

  TargetIconContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: -52,
  } as ViewStyle,

  TargetIcon: {
    width: 148,
    height: 108,
  } as ViewStyle,

  PrizeContainer: {
    marginBottom: 24,
    marginTop: 19,
    alignSelf: 'center',
    width: '100%',
    paddingVertical: 14,
  } as ViewStyle,

  PriceContainerImage: {
    borderRadius: 8,
  },

  AchievedMileStoneCount: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 14,
  } as TextStyle,

  RewardsContainer: {
    alignItems: 'center',
    paddingHorizontal: 15,
  } as ViewStyle,

  PriceWonTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ModalClosingBottomIcon: {
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: colors.palette.white,
    borderRadius: 25,
    padding: 5,
    zIndex: 5,
  } as ViewStyle,

  CircularProgress: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    alignContent: 'center',
  } as ViewStyle,

  Cross: {
    position: 'absolute',
    top: 5,
    left: 6,
  } as ViewStyle,

  CoinsText: {
    color: colors.palette.greyE9E,
    fontSize: 16,
    textAlign: 'center',
    marginHorizontal: 4,
  } as TextStyle,

  TournamentDate: {
    fontSize: 10,
    marginTop: 5,
    fontFamily: fonts.regular
  } as TextStyle,

  ClaimNowButton: {
    height: 32,
    backgroundColor: colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    marginBottom: 15
  } as ViewStyle,

  ClaimNowLabel: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.white,
    textTransform: 'uppercase'
  } as TextStyle

})
