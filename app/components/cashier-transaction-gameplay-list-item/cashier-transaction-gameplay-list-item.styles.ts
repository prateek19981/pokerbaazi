import { StyleSheet } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E
  },
  Flex1: {
    flex: 1
  },
  DetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    marginHorizontal: 16
  },
  Heading: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  AmountDetails: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 4,
  },
  BankDetailsContainer: {
    backgroundColor: colors.palette.grayF9,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  },
  BankDetailSeparator: {
    width: 1,
    height: 24,
    borderRadius: 20,
    backgroundColor: colors.palette.greyE9E,
    marginHorizontal: 5
  },
  BankDetailsSubText: {
    fontSize: 11,
    color: colors.palette.black80,
    flex: 1
  },
  BankDetailsSubTextRight: {
    fontSize: 11,
    color: colors.palette.black80,
    flex: 1,
    textAlign: 'right'
  },
  HeadingText: {
    color: colors.palette.black212,
    flex: 1,
    fontSize: 14,
  },
  TransactionTimeText: {
    fontSize: 10,
    color: colors.palette.gre7A7,
    flex: 1,
    paddingLeft: 20, 
  },
  AmountText: {
    fontSize: 14,
    color: colors.palette.black212,
    fontFamily: fonts.semibold
  },
  ProcessingFeeText: {
    color: colors.palette.grey646,
    fontSize: 10
  },
  FontMedium: {
    fontFamily: fonts.medium
  },
  FailedTextContainer: {
    backgroundColor: colors.palette.pink252,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12
  },
  FailedText: {
    color: colors.palette.grey373,
    fontSize: 12,
    lineHeight: 18
  },
  BuyInIcon: {
    marginRight: 5
  },
  BuyOutColor: {
    color: colors.palette.green0F
  },
  GameItemContainer: {
    paddingTop: 17,
    paddingBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    justifyContent: 'space-between'
  },

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  AofTag: {
    width: 58,
    height: 18,
    overflow: 'hidden',
    elevation: 1000
  },

  ZoomBadge: {
    flexDirection: 'row',
    elevation: 1000,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 2,
    borderCurve: 'continuous',
    backgroundColor: colors.palette.green2D,
    alignItems: 'center',
    justifyContent: 'center',
  },

  GameTitle: {
    color: colors.palette.black212,
    fontSize: 14
  },

  GameBlindsIcon: {
    width: 14,
    height: 14,
  },

  GameBlinds: {
    color: colors.palette.black212,
    fontSize: 12,
    marginLeft: 4,
  },

  GameDottedLine: {
    color: colors.palette.greyD0,
    // fontSize: 20,
    marginTop: -7,
    marginHorizontal: 16
  },

  OfcGameTypeBadge: {
    minWidth: 90,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11
  },

  GameTypeBadge: {
    minWidth: 60,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11
  },

  GameTypeBadgeSuperHoldem: {
    minWidth: 84,
  },

  GameTypeBadgeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    textTransform: 'uppercase',
    lineHeight: 14
  },

  GameInprogressContainer: {
    backgroundColor: colors.palette.orange248,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },

  GameInProgressText: {
    fontSize: 10,
    color: colors.palette.redF27,
    marginLeft: 4
  },

  GameStuckContainer: {
    backgroundColor: colors.palette.yellow16,
    paddingVertical: 3
  },

  GameStuckText: {
    color: colors.palette.blue3B41,
    marginLeft: 6
  },

  NetWinningsContainer: {
    backgroundColor: colors.palette.grayF9,
    paddingHorizontal: 16,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16
  },

  NetWinCase: {
    backgroundColor: colors.palette.green15
  },

  NetWinningsText: {
    color: colors.palette.black212,
    flex: 1,
    fontSize: 14,
  },

  NetWinningsTextPositive: {
  },

  NetWinningsAmount: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  },

  NetWinningsPositive: {
    color: colors.palette.green0F,
    fontFamily: fonts.semibold
  },

  NetWinningsNegative: {
    color: colors.palette.redA80
  },

  GameTypeText: {
    fontSize: 9,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.42
  },

  GameTypeContainer: {
    // marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    // paddingHorizontal: 16,
    minWidth: 89,
    minHeight: 20,
    // paddingVertical: 2,
    borderRadius: 4
  },

  OfcRewardsStakeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    textTransform: 'uppercase'
  },

  StakeContainer: {
    // minWidth: 60,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11,
    backgroundColor: colors.palette.green2D,
  },
  TypeContainer: {
    paddingLeft: 4,
  }

})
