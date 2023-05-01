import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Layer1Container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.greyD33,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  RowContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3
  },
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
  },
  TimeContainer: {
    paddingHorizontal: 20,
    backgroundColor: colors.palette.red06,
    paddingVertical: 3,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 10,
    position: 'absolute',
    right: 0,
    top: 0
  },
  NoWinningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingLeft: 15,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  Layer2Container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 10,
    paddingLeft: 15,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  Layer2Sections: {
    flex: 1,
    alignItems: 'center'
  },
  FlexSmall: {
    flex: 0.4,
    marginBottom: 6
  },
  CupContainer: {
    padding: 2,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.palette.grey25A,
    backgroundColor: colors.palette.blueFFFF,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -13,
    zIndex: 1,
  },
  CoinText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.text,
    lineHeight: 19.2
  },
  RankText: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.text,
    lineHeight: 19.2
  },
  NoWinningHeaderIcon: {
    width: 48,
    height: 48,
  },

  ImageBgContentContainer: {
    flexDirection: 'row',
    padding: 12,
    width: '100%',
  },

  ImageBgImageStyle: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },

  ImageBgStyle: {
    height: 72,
  },

  TileFooter: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    height: 32,
    borderBottomLeftRadius: 8,
    borderBottomEndRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  NoWinningPlayEarnText: {
    color: colors.palette.blue04,
    fontSize: 14,
    fontFamily: fonts.regular,
    marginEnd: 5,
  },

  Container: {
    marginHorizontal: 16,
    borderRadius: 10,
  },

  WinningFooterButtonContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  DailyEarningsText: {
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '500',
    marginLeft: 3.5,
  },

  DailyEarningsIcon: {
    width: 27,
    height: 19.5,
  },

  DailyEarningsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    borderRadius: 4,
    paddingHorizontal: 8,
    backgroundColor: colors.palette.blueDCF,
  },
  SubTitleText: {
    flex: 1,
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  },
  WinningSubTitleText: {
    flex: 1,
    fontSize: 11,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
  },
  TitleText: {
    fontSize: 16,
    lineHeight: 19.2,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
  },
  PrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  WinningContainer: {
    // flex: 0.8,
    alignItems: 'center',
  },
  MyCoinContainer: {
    // alignItems: 'center',
    marginRight: 15
  },
  CenterIcon: {
    marginLeft: -10,
    marginRight: 10
  },
  WinningTitleContainer: {
    flex: 1,
    backgroundColor: colors.palette.lightblue,
    paddingVertical: 3,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    paddingLeft: 16,
  },

  WinningHeaderIcon: {
    width: 56,
    height: 54,
  },

  NoWinningSubTitleText: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    color: colors.palette.white,
    marginTop: 5,
  },

  NoWinningTitleContainer: {
    marginLeft: 12,
    marginRight: 28,
    marginVertical: 2,
  },

  Divider: {
    height: '100%',
    borderRightWidth: 1,
    borderColor: colors.palette.blue04,
  } as ViewStyle,
})
