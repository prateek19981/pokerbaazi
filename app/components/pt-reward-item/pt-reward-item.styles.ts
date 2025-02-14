import { fonts, colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  DividerContainer: {
    overflow: 'hidden',
    height: 1,
    marginVertical: 16
  } as ViewStyle,

  DashedDivider: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: colors.palette.greyD3D
  } as ViewStyle,

  ItemContainer: {
    borderRadius: 16,
    marginVertical: 8
  },
  TopItemContainer: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    padding: 16
  },
  TopItemPadding: {
    paddingTop: 24
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  ClaimButton: {
    height: 32,
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.greyE9E,
    marginLeft: 16
  },
  AlignSelfEnd: {
    alignItems: 'flex-end',
    flex: 1
  },
  ClaimButtonMargin: {
    marginTop: 14
  },
  ActiveClaimButton: {
    backgroundColor: colors.palette.yellowBA,
    borderWidth: 1,
    borderColor: colors.palette.orange15
  },
  ClaimText: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.medium
  },
  ActiveClaimText: {
    color: colors.palette.orange15,
    fontSize: 14,
    fontFamily: fonts.semibold
  },
  Flex1: {
    flex: 1
  },
  CashbackText: {
    color: colors.palette.black212,
    fontSize: 14
    // flex: 1
  },
  TextDecoration: {
    textDecorationLine: 'underline'
  },
  CashbackValue: {
    fontFamily: fonts.bold
  },
  TicketContainer: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  CashMoneyIcon: {
    width: 20,
    height: 25,
    marginRight: 12
  },
  TicketsIcon: {
    width: 24,
    height: 24,
    marginRight: 8
  },
  CoinsIcon: {
    width: 16,
    height: 16
  },
  HandsIcon: {
    width: 11,
    height: 14
  },
  ClaimWithText: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.medium
  },
  MegaRewardContainer: {
    paddingTop: 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  MegaRewardText: {
    width: 124,
    height: 19
  },
  MegaRewardIcon: {
    width: 80,
    height: 53,
    position: 'absolute',
    top: -16,
    right: 27
  },

  MoreButton: {
    marginLeft: 4,
    flexDirection: 'row',
    alignItems: 'center'
  },

  MoreCountText: {
    color: colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.bold,
    lineHeight: 19
  },
  MoreText: {
    color: colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.bold,
    lineHeight: 19,
    textDecorationLine: 'underline'
  },
  ProgressBarContainer: {
    backgroundColor: colors.palette.blueF4,
    paddingHorizontal: 8,
    marginTop: 16,
    paddingTop: 6,
    paddingBottom: 8,
    borderRadius: 8
  },
  ProgressLineContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  ProgressTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  RowWithFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  JustifyContentEnd: {
    justifyContent: 'flex-end'
  },
  CoinsBar: {
    backgroundColor: colors.palette.red118,
    flex: 1,
    height: 4,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8
  },
  CoinsActiveProgress: {
    backgroundColor: colors.palette.redF27,
    height: 4,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8
  },
  HandsActiveProgress: {
    backgroundColor: colors.palette.blue67,
    height: 4,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8
  },
  LeftRadius8: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0
  },
  OnlyHandsBar: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    alignItems: 'flex-start'
  },
  CoinsText: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 2
  },
  CoinHandTitle: {
    color: colors.palette.greyD3D,
    fontSize: 8,
    fontFamily: fonts.medium
  },
  HandsText: {
    color: colors.palette.grey646,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 2
  },
  HandsBar: {
    backgroundColor: colors.palette.blue420,
    flex: 1,
    height: 4,
    alignItems: 'flex-end',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8
  },
  FlagIcon: {
    width: 16,
    height: 16
  },
  FlagIconContainer: {
    backgroundColor: colors.palette.white,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center'
  },
  CoinsAvailableText: {
    color: colors.palette.black212
  },
  ClaimCountText: {
    color: colors.palette.green4E,
    fontSize: 9,
    fontFamily: fonts.medium
  },
  ClaimCountContainer: {
    borderRadius: 8,
    backgroundColor: colors.palette.green125,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: -14,
    width: 80,
    paddingBottom: 15
  },
  Width80: {
    width: 80
  }
})
