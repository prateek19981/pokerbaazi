import { fonts } from '@theme'
import { StyleSheet, ViewStyle, TextStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({

  DottedLine: {
    color: colors.palette.greyD0,
    marginTop: -7,
    opacity: 0.5,
    marginHorizontal: 16
  },

  FooterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 16
  } as ViewStyle,

  ColumnContainer: {
    flex: 1,
    justifyContent: 'flex-end'
  } as ViewStyle,

  DeductionTitle: {
    fontSize: 12,
    color: colors.palette.greyFC,
    marginTop: 5
  } as TextStyle,

  AicStrip: {
    marginHorizontal: 16
  } as ViewStyle,

  DeductionValue: {
    fontSize: 14,
    color: colors.palette.grey373,
    fontFamily: fonts.medium
  } as TextStyle,

  FreeText: {
    color: colors.palette.green4E,
    fontFamily: fonts.medium
  },

  FeeRefunded: {
    textDecorationLine: 'line-through',
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB
  },

  AmountCreditContainer: {
    justifyContent: 'flex-end'
  } as TextStyle,

  AmountDetailSeparator: {
    borderLeftWidth: 1,
    borderColor: colors.palette.greyD3D
  } as TextStyle,

  LineThrough: {
    textDecorationLine: 'line-through'
  },

  TdsText: {
    color: colors.palette.black80,
    fontSize: 11,
    flex: 1,
    lineHeight: 15,
    paddingRight: 8
  },
  TdsApplicable: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    backgroundColor: colors.palette.greyF2,
    paddingVertical: 8,
    marginHorizontal: 16,
    paddingHorizontal: 14,
    borderRadius: 52,
    marginBottom: 12
  },
  TdsApplicableIcon: {
    marginRight: 4,
    paddingLeft: 8
  },
  WithdrawBankDetailsContainer: {
    backgroundColor: colors.palette.greyF2,
    paddingHorizontal: 16,
    alignItems: 'center',
    paddingVertical: 5,
    borderRadius: 54,
    marginHorizontal: 16,
    marginBottom: 16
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
    marginVertical: 8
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

  ResolutionTimeContainer: {
    backgroundColor: colors.palette.orange248,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  RevertButtonContainer: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    alignItems: 'center',
    padding: 10
  },

  RevertContainerWithNoTimer: {
    borderTopWidth: 0.5,
    borderTopColor: colors.palette.greyE9E
  },

  RevertButton: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  RevertText: {
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
    marginLeft: 8
  },

  Timer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.redF27,
    backgroundColor: colors.palette.redFFF,
    paddingVertical: 5,
    marginLeft: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 13
  },

  TimerText: {
    color: colors.palette.redF27,
    fontSize: 12
  },
  WithdrawMessageContainer: {
    backgroundColor: colors.palette.orange248,
    marginHorizontal: 16,
    borderRadius: 54,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  WithdrawRefundText: {
    textAlign: 'center',
    paddingVertical: 8,
    paddingHorizontal: 24,
    color: colors.palette.grey373,
    fontSize: 11,
    flex: 1
  },
  TdsBonusStyle: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 4
  },
  TdsAmount: {
    fontSize: 12,
    lineHeight: 15
  },

  YellowBackground: {
    backgroundColor: colors.palette.yellowDF
  }
})
