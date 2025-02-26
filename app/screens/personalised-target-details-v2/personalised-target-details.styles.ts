import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    flex: 1
  },
  HeaderText: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },
  HeaderContainer: {
    backgroundColor: colors.palette.blue67,
    paddingBottom: 15
  },
  CoinBalanceRow: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 21
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  SingleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 70
  },
  CoinBalanceCard: {
    borderRadius: 8,
    borderWidth: Device.isAndroid ? 0.5 : 0.2,
    borderColor: colors.palette.blueD1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.palette.blue177,
    flex: 1
  },
  CoinBalanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4
  },
  TotalEarnedText: {
    fontSize: 12,
    color: colors.palette.greyD3D
  },
  TotalEarnedValue: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },
  TotalEarnedRewardsValue: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.white
  },

  HyphenStyle: {
    fontSize: 24
  },

  RightIcon: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 4
  },
  CashMoneyIcon: {
    width: 18,
    height: 16,
    marginRight: 8
  },
  TicketsIcon: {
    width: 20,
    height: 20,
    marginRight: 8
  },
  CoinsIcon: {
    width: 24,
    height: 24,
    marginRight: 10
  },
  HandsIcon: {
    width: 17,
    height: 21,
    marginRight: 10
  },
  EmptyGap: {
    width: 16
  },
  RewardsCard: {
    borderRadius: 8,
    borderWidth: Device.isAndroid ? 0.5 : 0.2,
    borderColor: colors.palette.blueD1,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.palette.blue177,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  TicketsContainer: {
    marginLeft: 24
  },
  RewardCountHeight: {
    height: 29
  },
  Flex1: {
    flex: 1
  },
  AllRewardsText: {
    fontSize: 12,
    color: colors.palette.greyD3D
  },
  GradientBarContainer: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  EndingTimeBar: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 1
    // borderLeftWidth: 0
  },
  WithdrawStreakBar: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 1
  },
  EndingTimeContainer: {
    backgroundColor: colors.palette.greenECF,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4
  },
  EndsInText: {
    fontSize: 10,
    color: colors.palette.green0F,
    fontFamily: fonts.medium,
    lineHeight: 16
  },
  EligibleGamesText: {
    fontSize: 12,
    color: colors.palette.greyD3D,
    fontFamily: fonts.medium
  },
  EndsInBoldText: {
    fontSize: 10,
    color: colors.palette.green0F,
    lineHeight: 16,
    fontFamily: fonts.bold
  },
  NoWithdrawStreakText: {
    fontSize: 12,
    color: colors.palette.greyD3D,
    fontFamily: fonts.medium,
    marginLeft: 4
  },

  FireIcon: {
    width: 12,
    height: 14
  },

  InfoIcon: {
    width: 14,
    height: 14,
    marginLeft: 4
  },

  ClockIcon: {
    width: 16,
    height: 16,
    marginRight: 6
  },
  SlideAnimation: {
    backgroundColor: colors.palette.white,
    opacity: 0.3
  },
  HeaderStyle: {
    borderBottomWidth: 0,
    paddingHorizontal: 21,
    borderBottomColor: colors.palette.white,
    paddingTop: Device.statusBarHeight,
    height: (Device.isIOS ? 44 : 50) + Device.statusBarHeight
  } as ViewStyle,
  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    elevation: 7
  } as ViewStyle
})
