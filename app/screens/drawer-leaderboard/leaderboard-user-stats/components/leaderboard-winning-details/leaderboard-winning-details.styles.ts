import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  WinningDetailsContainer: {
    marginBottom: 20,
  },
  TotalWinningContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10
  } as ViewStyle,

  LottieContainer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: 10,
  } as ViewStyle,

  FileImage: {
    height: 50,
    width: 50
  } as ViewStyle,

  TotalWinningTextContainer: {
    marginLeft: 10,
  } as ViewStyle,

  TotalWinningText: {
    fontSize: 32,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  TotalWinningFromText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    minWidth: 170,
  } as TextStyle,

  WithdrawWinningButton: {
    flexDirection: 'row',
    backgroundColor: colors.palette.green04,
    alignSelf: 'center',
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 10,
  } as ViewStyle,

  WithdrawWinningText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingRight: 5,
  } as TextStyle,

  CurrentStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 25,
  } as ViewStyle,

  CurrentStatsAmount: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  CurrentStatsTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  CurrentStatsTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    opacity: 0.5,
    alignItems: 'center',
    paddingRight: 6,
  } as TextStyle,

  InfoIcon: {
    width: 10,
    height: 10,
  } as ImageStyle,

  LeaderboardGroupContainer: {
    height: 90,
    marginVertical: 10,
    marginRight: 10,
  } as ViewStyle,
  LeaderboardGroupItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 4,
    paddingHorizontal: 15,
    height: 80,
    flex: 1,
  } as ViewStyle,

  ActiveBadgeContainer: {
    position: 'absolute',
    overflow: 'hidden',
    width: 76,
    height: 16,
    left: -5,
    top: 2
  } as ViewStyle,

  ActiveBadge: {
    width: 76,
    height: 16,
  } as ImageStyle,

  ActiveBadgeShimmer: {
    position: 'absolute',
    width: 20,
    height: 32,
    opacity: 0.3,
    top: -8,
    backgroundColor: colors.palette.greenE5,
  } as ImageStyle,

  LeaderboardGroupItemTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingRight: 4,
  } as ViewStyle,

  LeaderboardGroupItemImage: {
    width: 36,
    height: 36,
    marginRight: 6,
  } as ImageStyle,

  LeaderboardGroupItemTitle: {
    fontSize: 17,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black,
    flex: 1,
  } as TextStyle,

  LeaderboardGroupItemAmountContainer: {
    alignItems: 'flex-end'
  } as ViewStyle,

  LeaderboardGroupItemAmountSubContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  LeaderboardGroupItemMoneyImage: {
    width: 14,
    height: 14,
    marginRight: 4,
  } as ImageStyle,

  LeaderboardGroupItemAmount: {
    fontSize: 17,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black,
  } as TextStyle,

  LeaderboardGroupItemAmountLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey70,
  } as TextStyle,
})
