import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  WinningDetailsContainer: {
    marginBottom: 35
  },
  TotalWinningContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30
  } as ViewStyle,

  FileImage: {
    height: 83,
    width: 83
  } as ViewStyle,

  TotalWinningText: {
    fontSize: 32,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  TotalWinningFromText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  WithdrawWinningButton: {
    flexDirection: 'row',
    backgroundColor: colors.palette.green22,
    alignSelf: 'center',
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 20,
    alignItems: 'center'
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

  LeaderboardGroupItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 10,
    paddingHorizontal: 15,
    paddingVertical: 20,
  } as ViewStyle,

  ActiveBadge: {
    position: 'absolute',
    width: 76,
    height: 16,
    left: -5,
    top: 5
  } as ImageStyle,

  LeaderboardGroupItemTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  LeaderboardGroupItemImage: {
    width: 30,
    height: 30,
    marginEnd: 10,
  } as ImageStyle,

  LeaderboardGroupItemTitle: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.black,
  } as TextStyle,

  LeaderboardGroupItemAmountContainer: {
    alignItems: 'flex-end'
  } as ViewStyle,

  LeaderboardGroupItemAmountSubContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  LeaderboardGroupItemMoneyImage: {
    width: 15,
    height: 15,
    marginEnd: 10,
  } as ImageStyle,

  LeaderboardGroupItemAmount: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.black,
  } as TextStyle,

  LeaderboardGroupItemAmountLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey70,
  } as TextStyle,
})
