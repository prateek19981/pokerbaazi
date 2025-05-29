import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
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
  IconContainer: {
    borderRadius: 4.5,
    width: 36,
    height: 36,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  CustomIcon: {
  },
  Heading: {
    flex: 1,
    gap: 4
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
    fontSize: 14,
    fontFamily: fonts.semibold
  },
  InfoIcon: {
    height: 12,
    width: 12
  },
  RowCenter: {
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center'
  },
  TransactionTimeText: {
    fontSize: 10,
    color: colors.palette.gre7A7
  },
  AmountText: {
    fontSize: 12,
    color: colors.palette.black212,
    fontFamily: fonts.semibold,
    lineHeight: 22,
    textAlign: 'right'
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
  }
}))
