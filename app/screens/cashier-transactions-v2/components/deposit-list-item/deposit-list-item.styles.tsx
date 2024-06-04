import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  ConfettiLottieContainer: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  ConfettiLottie: {
    width: '100%',
    height: '100%',
    transform: [{ scale: 1.7 }, { translateY: -30 }],
  },

  TournamentRankBadge: {
    position: 'absolute',
    top: -10,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center'
  },
  FailedTextContainer: {
    backgroundColor: colors.palette.pink252,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  FailedText: {
    color: colors.palette.grey373,
    fontSize: 12,
    lineHeight: 18,
    flex: 1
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
  TextAlignCenter: {
    textAlign: 'center',
    marginVertical: 8,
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
    color: colors.palette.black212
  },
  TransactionTimeText: {
    marginTop: 8,
    fontSize: 11,
    color: colors.palette.grey909
  },
  AmountText: {
    fontSize: 18,
    color: colors.palette.black212,
    fontFamily: fonts.semibold
  },
  ProcessingFeeText: {
    color: colors.palette.black80,
    fontSize: 11
  },
  FontMedium: {
    fontFamily: fonts.medium
  },

  DepositCodeBackground: {
    position: 'absolute',
    top: -1,
    left: -3,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 4,
    paddingRight: 10,
    paddingBottom: 8,
    paddingTop: 1
  },
  DepositCode: {
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    marginLeft: 4
  },
  PaddingGap: {
    paddingTop: 7
  },

})
