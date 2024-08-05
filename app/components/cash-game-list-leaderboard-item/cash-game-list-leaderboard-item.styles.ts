import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    margin: 8,
    marginVertical: 6,
    backgroundColor: colors.palette.white,
    borderRadius: 16
  } as ViewStyle,

  LeaderboardStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    padding: 8
  } as ViewStyle,

  LeaderboardTagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.greyD6F,
    borderRadius: 20,
    paddingVertical: 2,
    paddingHorizontal: 3,
  } as ViewStyle,

  TagDot: {
    height: 8,
    width: 8,
    backgroundColor: colors.palette.green2CB_28,
    borderRadius: 5,
    alignItems:'center',
    justifyContent: 'center',
  } as ViewStyle,

  TagDotInner: {
    height: 4,
    width: 4,
    backgroundColor: colors.palette.green2CB,
    borderRadius: 5,
  } as ViewStyle,

  TagText: {
    fontSize: 9,
    marginHorizontal: 2,
  } as ViewStyle,

  LeaderboardTimerContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.whiteF5F,
    borderRadius: 20,
    paddingVertical: 2,
    paddingHorizontal: 3,
    overflow: 'hidden',
    alignItems: 'center'
  } as ViewStyle,

  ClockIcon: {
    height: 10,
    width: 10
  } as ImageStyle,

  TimeText: {
    fontSize: 9,
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: colors.palette.blueC7D,
    borderRadius: 16,
    alignItems: 'center',
  } as ViewStyle,

  LeaderboardImage: {
    height: 40,
    width: 40,
  } as ImageStyle,

  LeaderboardWinnerImage: {
    height: 48,
    width: 48,
  } as ImageStyle,

  LeaderboardRankContainer: {
    position: 'absolute',
    bottom: -10,
    left: -3,
    right: -3,
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  LeaderboardRank: {
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
  } as ImageStyle,

  LeaderboardDetailsContainer: {
    marginLeft: 10,
    flex: 1
  } as ImageStyle,

  LeaderboardTitle: {
    fontSize: 12,
    fontFamily: fonts.semibold,
  } as TextStyle,

  PrizeContainer: {
    flexDirection: 'row',
    marginTop: 4,
  } as TextStyle,

  LeaderboardPrize: {
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  LeaderboardPrizeHighlight: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: colors.palette.blue208E,
  } as TextStyle,

  ArrowContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 40,
    padding: 2,
  } as ViewStyle,
})
