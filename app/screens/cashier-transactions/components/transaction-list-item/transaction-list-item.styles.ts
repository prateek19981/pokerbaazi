import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  CardContainer: {
    marginHorizontal: 15,
    marginTop: 7,
    marginBottom: 10,
    borderRadius: 16,
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  TextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomColor: isDark ? colors.palette.black27 : colors.palette.greyF0,
    borderBottomWidth: 1,
    paddingBottom: 8,
  } as ViewStyle,

  LeftText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
    marginRight: 20
  } as TextStyle,

  RightText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.cardViewPrimaryLabelColor,
  } as TextStyle,

  CardContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 2,
    flexDirection: 'column',
    justifyContent: 'space-between',
  } as ViewStyle,

  LeftTextType: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  LeftTextStatusContainer: {
    backgroundColor: colors.palette.green22,
    marginTop: 8,
    borderRadius: 4,
    padding: 4,
    alignItems: 'center',
    width: 120
  } as ViewStyle,

  LeftTextStatus: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  DepositCodeContainer: {
    // flex: 1.2,
    marginLeft: 5,
    marginRight: 2,
  } as ViewStyle,

  RevertContainer: {
    width: 60,
    marginTop: 8,
    marginLeft: 15,
  } as ViewStyle,

  ScissorIcon: {
    position: 'absolute',
    top: -6,
    left: -6
  } as ViewStyle,

  DepositCodeButton: {
    borderWidth: 1,
    borderStyle: 'dotted',
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue67,
    borderRadius: 2,
  } as ViewStyle,

  DepositCodeButtonText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyFC,
    padding: 3,
    textAlign: 'center'
  } as TextStyle,

  TypeContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    flexDirection: 'row',
  } as ViewStyle,

  AmountContainer: {
    justifyContent: 'flex-end',
    flexDirection: 'row',
  } as ViewStyle,

  BalanceText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  RewardBalanceText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontSize: 18,
    lineHeight: 22,
    fontFamily: fonts.medium,
    marginLeft: 4
  } as TextStyle,

  ViewStatusButton: {
    flexDirection: 'row',
    marginTop: 10,
    padding: 6,
  } as ViewStyle,

  ViewStatusText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.medium,
  } as TextStyle,

  SupportMailText: {
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
  } as TextStyle,

  FooterContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: isDark ? colors.palette.black27 : colors.palette.greyEB,
    justifyContent: 'space-between',
    // alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10
  } as ViewStyle,

  ColumnContainer: {
    flex: 0.33
  } as ViewStyle,

  DeductionTitle: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey909,
  } as TextStyle,

  DeductionValue: {
    fontSize: 14,
    lineHeight: 16.8,
    color: isDark ? colors.palette.white : colors.palette.black80,
    fontFamily: fonts.medium,
    marginTop: 4
  } as TextStyle,

  AmountCreditContainer: {
    // borderLeftWidth: 1,
    // borderColor: colors.palette.greyD3D,
    flex: 0.33,
    paddingLeft: 16,
    alignItems: 'center'
  } as TextStyle,

  AmountDetailSeparator: {
    borderLeftWidth: 1,
    borderColor: colors.palette.greyD3D,
  } as TextStyle,

  ContentContainer: {
    paddingVertical: 12,
  } as ViewStyle,

  SubLabelText: {
    fontSize: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyFC,
    paddingHorizontal: 15,
    marginTop: 10
  } as TextStyle,

  CashbackContainer: {
    borderTopWidth: 1,
    borderColor: colors.palette.greyEB,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 5
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    fontSize: 12,
    lineHeight: 16,
    color: isDark ? colors.palette.white : colors.palette.black80,
  } as TextStyle,

  Value: {
    fontSize: 14,
    lineHeight: 16.8,
    color: isDark ? colors.palette.white : colors.palette.black80,
    fontFamily: fonts.medium,
  } as TextStyle,

  NetTitle: {
    fontFamily: fonts.bold,
    marginTop: 3
  } as TextStyle,

  MarginTop: {
    marginTop: 7
  } as ViewStyle,

  TransactionRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  ViewDetailContainer: { flexDirection: 'row', alignItems: 'center', alignSelf: 'center', padding: 4, paddingTop: 12 },
  ViewDetailText: {
    color: isDark ? colors.palette.white : colors.palette.blue04,
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.medium,
    marginHorizontal: 5
  },

  // breakup styles
  DepositContainerMargin: {
    marginHorizontal: -15,
    marginTop: 10,
    marginBottom: -13,
    borderRadius: 8,
    overflow: 'hidden'
  },
  DepositContainer: { backgroundColor: isDark ? colors.palette.black : colors.palette.whiteFAF, width: '100%', paddingtop: 5 },
  DepositRequestedContainer: { flexDirection: 'row', alignItems: 'center', width: '100%', paddingHorizontal: 15, marginVertical: 10 },
  ProcessingFeeContiainer: { flexDirection: 'row', alignItems: 'center', width: '100%', paddingHorizontal: 15, marginBottom: 10 },
  GreenGradientContainer: { width: '100%', paddingHorizontal: 15, paddingVertical: 10 },
  LimitedOfferContainer: { flexDirection: 'row', alignItems: 'center', width: '100%' },
  PaddingGapHorizontal: { paddingHorizontal: 15 },
  TotalDebitedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 15,
    marginTop: 10,
    marginBottom: 12,
  },
  ProcessingBreakupContainer: {
    width: '100%',
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: isDark ? colors.palette.black141 : colors.palette.black212 + '08',
  },
  ProcessingFeeInsideContainer: { width: '100%', flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  GreyLine: { width: '100%', height: 1, backgroundColor: colors.palette.black0D },
  FlexGap: { flex: 1 },
  ProcessingMode: {
    color: isDark ? colors.palette.gre7A7 : colors.palette.greyBDB,
    fontSize: 10,
    fontFamily: fonts.regular,
    lineHeight: 13,
  },
  ProcessingFeeInsideHeading: { color: colors.palette.gre7A7, fontSize: 12, fontFamily: fonts.regular, lineHeight: 15 },
  ProcessingFeeInsideActual: {
    color: colors.palette.grey909,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 18,
    textDecorationLine: 'line-through',
  },
  ProcessingFeeInside: { color: colors.palette.gre7A7, fontSize: 14, fontFamily: fonts.regular, lineHeight: 18 },
  GstContainer: { width: '100%', flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  GstHeading: { color: colors.palette.grey7A, fontSize: 12, fontFamily: fonts.regular, lineHeight: 15 },
  Gst: { color: colors.palette.grey7A, fontSize: 14, fontFamily: fonts.regular, lineHeight: 18 },
  TotalDebited: { color: colors.palette.green4E, fontSize: 14, fontFamily: fonts.medium, lineHeight: 18 },
  TotalDebitedActual: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 15,
    textDecorationLine: 'line-through',
  },
  TotalDebitedHeading: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 17,
  },

  LimitedOffer: { color: colors.palette.green4E, fontSize: 12, fontFamily: fonts.regular, lineHeight: 16 },
  LimitedOfferHeading: {
    color: isDark ? colors.palette.white : colors.palette.green4E,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
  },

  ProcessingFeesActual: {
    color: colors.palette.grey909,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 18,
    textDecorationLine: 'line-through',
  },
  ProcessingFees: {
    color: isDark ? colors.palette.gre7A7 : colors.palette.black212,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 18,
  },
  ProcessingFeesHeading: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
    marginRight: 5,
  },

  DepositRequestedHeading: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
  },
  DepositRequested: {
    color: isDark ? colors.palette.gre7A7 : colors.palette.black212,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 18,
  },
})
