import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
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
  CustomIcon: {
    marginRight: 8
  },
  AicIconLarge: {
    height: 32,
    width: 28.417,
    marginRight: 8
  },
  Heading: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  FlexGap: {
    width: 8
  },
  AmountDetails: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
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
    lineHeight: 18,
    marginRight: 8,
    fontSize: 14
  },
  TransactionTimeText: {
    fontSize: 10,
    color: colors.palette.grey909,
    flex: 1,
    lineHeight: 18
  },
  AmountText: {
    fontSize: 14,
    color: colors.palette.black212,
    fontFamily: fonts.semibold,
    lineHeight: 17
  },
  StrikeAmount: {
    fontSize: 12,
    color: colors.palette.greyA6A,
    fontFamily: fonts.semibold,
    lineHeight: 17,
    textDecorationLine: 'line-through'
  },
  BuyOutColor: {
    color: colors.palette.green0F
  },
  ProcessingFeeText: {
    color: colors.palette.black80,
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

  RewardTag: {
    paddingHorizontal: 4,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.palette.orange72,
    backgroundColor: colors.palette.brownE1,
    marginLeft: 8
  },

  RewardText: {
    color: colors.palette.brown7C,
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 15
  },

  StopWatchIconContainer: {
    backgroundColor: colors.palette.blue427,
    alignItems: 'center',
    justifyContent: 'center',
    height: 20,
    width: 20,
    borderRadius: 10,
    marginRight: 4
  },

  GameBlindsIcon: {
    width: 16,
    height: 16
  },

  GameBlinds: {
    color: colors.palette.black212,
    fontSize: 10,
    marginLeft: 3,
    marginRight: 8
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
    minWidth: 84
  },

  GameTypeBadgeText: {
    lineHeight: 15,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    textTransform: 'uppercase'
  },
  AicIcon: {
    width: 12,
    height: 13.5,
    paddingHorizontal: 2,
    paddingVertical: 1.2,
    marginRight: 4
  },
  AicGradient: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center'
  }
})
