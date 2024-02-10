import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    marginHorizontal: 16,
    borderRadius: 22,
    overflow: 'hidden'
  } as ViewStyle,

  RowContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  RankContainer: {
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green71D + '80',
    paddingVertical: 3,
    marginRight: 10,
    overflow: 'hidden',
    borderTopLeftRadius: 10,
    position: 'absolute',
    left: 0,
    top: 0
  } as ViewStyle,

  NoWinningContainer: {
    justifyContent: 'flex-end',
    paddingLeft: 15,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  } as ViewStyle,

  NoWinningsRightContainer: {
    alignSelf: 'flex-end',
    alignItems: 'center',
    marginRight: 10,
  } as ViewStyle,

  NoWinningsLeftContainer: {
    height: '100%',
    alignSelf: 'flex-end',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    position: 'absolute',
    paddingLeft: 22,
    left: 0,
    top: 0,
  } as ViewStyle,

  NoWinningsTrophyBG: {
    width: 151,
    height: 140,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 11,
  } as ImageStyle,

  NoWinningsTrophy: {
    width: 69,
    height: 96,
  } as ImageStyle,

  Podium: {
    width: 200,
    height: 57,
    marginRight: -11,
    marginBottom: -12,
  } as ImageStyle,

  NoWinningTitle: {
    fontSize: 14 * Device.tableScale,
    color: colors.palette.greyF2,
    lineHeight: 18,
  } as TextStyle,

  NoWinningSubTitle: {
    fontSize: 11.22 * Device.tableScale,
    color: colors.palette.greyF2,
    marginTop: 5,
    lineHeight: 16,
    marginBottom: 1,
  } as TextStyle,

  NoWinningAmount: {
    fontSize: 19 * Device.tableScale,
  } as TextStyle,

  Layer2Container: {
    paddingBottom: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: 'center',
  } as ViewStyle,

  Layer2Sections: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end'
  } as ViewStyle,

  PaidPlacesWrapper: {
    width: "100%",
    alignItems: 'center'
  } as ViewStyle,

  WinningIconContainer: {
    height: 25,
    width: 25,
    borderRadius: 12.5,
    borderWidth: 2,
    borderColor: colors.palette.red4A,
    backgroundColor: colors.palette.redF7,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -13,
    zIndex: 1,
  } as ViewStyle,

  CoinText: {
    fontSize: 16 * Device.tableScale,
    fontFamily: fonts.regular,
    color: colors.text,
    lineHeight: 19.2
  } as TextStyle,

  RankText: {
    fontSize: 16 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.text,
    lineHeight: 19.2
  } as TextStyle,

  TileFooter: {
    flexDirection: 'row',
    backgroundColor: colors.palette.blue19,
    height: 33,
    borderBottomLeftRadius: 8,
    borderBottomEndRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NoWinningPlayEarnText: {
    color: colors.palette.greyF2,
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.regular,
    marginEnd: 5,
  } as TextStyle,

  WinningFooterButtonContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%'
  } as ViewStyle,

  CountDownText: {
    fontSize: 12.35 * Device.tableScale,
    color: colors.palette.whiteEA,
    fontFamily: fonts.semibold,
    textTransform: 'uppercase',
  } as TextStyle,

  SubTitleText: {
    flex: 1,
    fontSize: 11.5 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  },

  Label: {
    fontSize: 11.5 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    marginTop: 3,
  },
  WinningSubTitleText: {
    flex: 1,
    fontSize: 11 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
  } as TextStyle,

  TitleText: {
    fontSize: 18 * Device.tableScale,
    lineHeight: 22 * Device.tableScale,
    color: colors.palette.white,
  } as TextStyle,

  WinningText: {
    fontSize: 18 * Device.tableScale,
    lineHeight: 22 * Device.tableScale,
    color: colors.palette.yellowF6,
  } as TextStyle,

  NoWinningRank: {
    fontSize: 33 * Device.tableScale,
    color: colors.palette.yellowF6,
    fontFamily: fonts.semibold,
    textShadowColor: colors.palette.shadowColor,
    textShadowOffset: { width: -3, height: 3 },
    textShadowRadius: 0,
  } as TextStyle,

  PrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  WinningTitleContainer: {
    flex: 1,
    backgroundColor: colors.palette.red28,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    paddingLeft: 16,
    height: 30,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 18,
  } as ViewStyle,

  NoWinningSubTitleText: {
    fontSize: 12 * Device.tableScale,
    fontWeight: '400',
    lineHeight: 16,
    color: colors.palette.white,
    marginTop: 5,
  } as TextStyle,

  Divider: {
    height: '100%',
    borderRightWidth: 1,
    borderColor: colors.palette.greyF2,
  } as ViewStyle,

  ArrowWrapper: {
    borderWidth: 1,
    borderColor: colors.palette.greyF2,
    height: 16,
    width: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 1,
  } as ViewStyle,

  NoWinningRankInnerContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-end',
    paddingTop: 25,
  } as ViewStyle,

  NoWinningRankOuterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 142,
  } as ViewStyle,

  NoWinningRankCenterContainer: {
    height: 142,
    width: 153,
    position: 'absolute',
    alignItems: 'center',
  } as ViewStyle,

  RankLabel: {
    height: 23,
    paddingHorizontal: 13,
    alignSelf: 'center',
    justifyContent: 'center',
    shadowColor: colors.palette.shadowColor,
    backgroundColor: colors.palette.greyD9,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 4.5,
    borderBottomRightRadius: 7,
    borderBottomLeftRadius: 7,
    zIndex: 1,
  } as ViewStyle,

  RankLabelText: {
    fontSize: 11.5 * Device.tableScale,
    color: colors.palette.blue08
  } as TextStyle,

  NoRankWinningsBadge: {
    height: 55 * 1.53,
    width: 55,
    marginTop: -2,
    justifyContent: 'center',
    paddingBottom: 25,
    alignItems: 'center',
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    elevation: 10,
    shadowRadius: 5,
  } as ImageStyle,

  NoWinningRankText: {
    color: colors.palette.yellowF6,
    fontSize: 22 * Device.tableScale,
    lineHeight: 25 * Device.tableScale,
    fontFamily: fonts.semibold
  } as TextStyle,

  NoWinningRanktextThreeDigit: {
    color: colors.palette.yellowF6,
    fontSize: 18 * Device.tableScale,
    lineHeight: 21 * Device.tableScale,
    fontFamily: fonts.semibold
  } as TextStyle,

  NoWinningRankPodium: {
    width: 199,
    height: 56,
    marginBottom: -20,
    marginRight: -13,
    marginTop: 10,
  } as ImageStyle,

  NoWinningRankTimeContainer: {
    paddingHorizontal: 10,
    backgroundColor: colors.palette.red78,
    height: 28,
    justifyContent: 'center',
    borderTopLeftRadius: 14,
    borderBottomRightRadius: 14,
    position: 'absolute',
    left: 0,
    top: 0
  } as ViewStyle,

  EndsInText: {
    fontSize: 12.35 * Device.tableScale,
    color: colors.palette.whiteEA,
  } as TextStyle,

  NoWinningRankTopPrizeTitleContainer: {
    flex: 1,
    backgroundColor: colors.palette.red28,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    paddingLeft: 16,
    height: 30,
    justifyContent: 'center',
    alignItems: 'flex-start'
  },

  NoWinningRankCupContainer: {
    height: 25,
    width: 25,
    borderRadius: 12.5,
    borderWidth: 2,
    borderColor: colors.palette.red4A,
    backgroundColor: colors.palette.redF7,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -13,
    zIndex: 1,
  } as ViewStyle,

  /**
   * Winning view styles
   * */
  WinningRankTimeContainer: {
    paddingHorizontal: 10,
    backgroundColor: colors.palette.green17,
    height: 28,
    justifyContent: 'center',
    borderTopLeftRadius: 14,
    borderBottomRightRadius: 14,
    position: 'absolute',
    left: 0,
    top: 0
  } as ViewStyle,

  WinningTopPrizeTitleContainer: {
    flex: 1,
    backgroundColor: colors.palette.green17,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    paddingLeft: 16,
    height: 30,
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  WinningRankCupContainer: {
    height: 25,
    width: 25,
    borderRadius: 12.5,
    borderWidth: 2,
    borderColor: colors.palette.green43,
    backgroundColor: colors.palette.redF7,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -13,
    zIndex: 1,
  } as ViewStyle,

  WinningRankCenterContainer: {
    height: 102,
    width: 95,
    alignItems: 'center',
  } as ViewStyle,

  WinningRankCenterContainerBG: {
    height: 120,
    width: 120,
    position: 'absolute',
    alignItems: 'center',
  } as ViewStyle,

  RankWinningsBadge: {
    height: 47 * 1.53,
    width: 47,
    marginTop: -2,
    paddingBottom: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    elevation: 10,
    shadowRadius: 5,
  } as ImageStyle,

  WinningRankOuterContainer: {
    marginBottom: 17
  } as ViewStyle,

  WinningRankText: {
    color: colors.palette.white,
    fontSize: 20 * Device.tableScale,
    lineHeight: 23 * Device.tableScale,
    fontFamily: fonts.semibold
  } as TextStyle,

  WinningRanktextThreeDigit: {
    color: colors.palette.yellowF6,
    fontSize: 15 * Device.tableScale,
    lineHeight: 19 * Device.tableScale,
    fontFamily: fonts.semibold
  } as TextStyle,

  CoinContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  WinningCoinTitleContainer: {
    flex: 1,
    paddingLeft: 16,
    height: 30,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 18,
  } as ViewStyle,

  CoinsTitleText: {
    fontSize: 18 * Device.tableScale,
    lineHeight: 22 * Device.tableScale,
    marginLeft: 1,
    color: colors.palette.white,
  } as TextStyle,

  WinningRankInnerContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-end',
  } as ViewStyle,

  WinningRankPodium: {
    width: 199,
    height: 56,
    marginBottom: -20,
    marginRight: -13,
  } as ImageStyle,
})
