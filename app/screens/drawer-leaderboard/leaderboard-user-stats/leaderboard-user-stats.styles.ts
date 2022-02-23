import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    height: '100%',
    width: '100%'
  } as ViewStyle,

  LoaderContainer: StyleSheet.absoluteFill as ViewStyle,

  ListFooter: {
    top: -1,
    height: 100,
    backgroundColor: colors.inverseWhiteBlackColor,
  } as ViewStyle,

  LedgerHeaderContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    paddingVertical: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 25,
    paddingHorizontal: 20,
    bottom: -1
  } as ViewStyle,

  LedgerHeaderTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  HeaderImage: {
    height: 32,
    width: 32,
    marginRight: 10,
  } as ImageStyle,

  HeaderTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black
  } as TextStyle,

  Divider: {
    backgroundColor: isDark ? colors.palette.white : colors.palette.grey70,
    height: 1,
    width: '100%',
    marginTop: 5,
    opacity: 0.14
  } as ViewStyle,

  ColumnContainer: {
    flexDirection: 'row',
    marginTop: 20,
  } as ViewStyle,

  ColumnLeaderboardContainer: {
    flexDirection: 'row',
    flex: 1.5,
    alignItems: 'center'
  } as ViewStyle,

  ColumnPrizeContainer: {
    flexDirection: 'row',
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ColumnRankContainer: {
    flexDirection: 'row',
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ColumnHeaderText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black
  } as TextStyle,

  ColumnHeaderImage: {
    height: 20,
    width: 20,
    marginRight: 5,
  } as TextStyle,

  LedgerItemContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    paddingTop: 10,
    paddingHorizontal: 20,
  } as ViewStyle,

  LedgerItemContentContainer: {
    flexDirection: 'row',
    marginBottom: 10
  } as ViewStyle,

  LedgerItemImage: {
    height: 20,
    width: 20,
    marginRight: 10,
    marginTop: 5,
    alignSelf: 'flex-start'
  } as TextStyle,

  PrizeText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.black
  } as TextStyle,

  RankText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.black
  } as TextStyle,

  LeaderboardNameContainer: {
    width: '100%'
  } as ViewStyle,

  LeaderboardName: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black
  } as TextStyle,

  LeaderboardDateTime: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.black,
    opacity: 0.6,
    marginTop: 5
  } as TextStyle,

  TagContainer: {
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 5,
    width: '60%'
  },

  CashLeaderboardTag: {
    fontSize: 10,
    backgroundColor: colors.palette.greenA1,
    textAlign: 'center',
    color: colors.palette.white,
    paddingVertical: 2,
    paddingHorizontal: 10
  } as TextStyle,

  LicLeaderboardTag: {
    fontSize: 10,
    backgroundColor: colors.palette.blueA1FF,
    textAlign: 'center',
    color: colors.palette.white,
    paddingVertical: 2,
    paddingHorizontal: 10
  } as TextStyle,

  EmptyViewContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    // height: 250,
  } as ViewStyle,

})
