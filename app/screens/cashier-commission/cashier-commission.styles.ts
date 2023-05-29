import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  AbsoluteCenter: {
    zIndex: 11,
    ...StyleSheet.absoluteFillObject,
    elevation: 5
  } as ViewStyle,

  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67
  } as TextStyle,

  CommissionDisclaimer: {
    fontSize: 12,
    color: colors.palette.redFF,
    paddingHorizontal: 20,
    textAlign: 'center',
    marginTop: 10
  } as TextStyle,

  ContentContainer: {
    paddingTop: 25,
    paddingBottom: 62,
  } as ViewStyle,

  CommissionBalanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    marginHorizontal: 15
  } as ViewStyle,

  CommissionBalanceLabel: {
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
    fontSize: 16,
  } as TextStyle,

  CommissionBalanceText: {
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium,
    fontSize: 18,
  } as TextStyle,

  CommissionInputCard: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    borderRadius: 8,
    paddingBottom: 25,
    marginBottom: 24,
    marginHorizontal: 15
  } as ViewStyle,

  CommissionInput: {
    // color: colors.palette.blue67,
    fontFamily: fonts.regular,
    fontSize: 22,
    paddingBottom: 10
  } as TextStyle,

  CommissionInputPlaceholder: {
    fontSize: 22,
    fontFamily: fonts.regular,
    position: 'absolute',
    left: 0,
    bottom: -25
  } as TextStyle,

  CommissionInputContainer: {
    marginHorizontal: 0,
    marginBottom: 0,
  } as ViewStyle,

  RupeePrefixStaticText: {
    lineHeight: 30,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    fontSize: 22,
    paddingBottom: 10
  } as TextStyle,

  SeparatorView: {
    backgroundColor: colors.palette.greyDB,
    height: 1,
    borderRadius: 2,
  } as ViewStyle,

  CommissionButtonContainer: {
    paddingTop: 40,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  TransferButton: {
    flex: 1,
    height: 40,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.green22,
  } as ViewStyle,

  WithdrawButton: {
    flex: 1,
    height: 40,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.blue04,
    marginLeft: 10,
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  VerifyAccountText: {
    marginTop: 13,
    fontSize: 10,
    color: colors.palette.greyB3,
    fontFamily: fonts.regular,
    lineHeight: 15,
    textAlign: 'center'
  } as TextStyle,

  KycStatusContainer: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    justifyContent: 'center',
    borderRadius: 8,
    marginBottom: 24,
    marginHorizontal: 15
  } as ViewStyle,

  BalanceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  KycStatusLabel: {
    color: colors.cardViewPrimaryLabelColor,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
  } as TextStyle,

  KycStatusText: {
    color: colors.palette.black933,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20
  } as TextStyle,

  KYCTextGreenColor: {
    color: colors.palette.green22,
  } as TextStyle,

  KYCTextRedColor: {
    color: colors.palette.red06,
  } as TextStyle,

  TdsCardContainer: {
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 17,
    marginHorizontal: 15
  } as ViewStyle,

  TdsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  TdsPolicyLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  TdsPolicyTextContainer: {
    marginLeft: 10,
  } as ViewStyle,

  TdsPolicyText: {
    color: colors.cardViewPrimaryLabelColor,
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
  } as TextStyle,

  TdsPolicySubText: {
    color: colors.palette.greyB3,
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
  } as TextStyle,

  ArrowContainer: {
    width: 18,
    height: 24,
    justifyContent: 'center'
  } as ViewStyle,

  Arrow: {
    borderColor: colors.palette.greyA2,
    borderTopWidth: 0,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    marginRight: 22,
    padding: 5,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
  } as ViewStyle,

  WithdrawLimitContainer: {
    paddingHorizontal: 10,
    justifyContent: 'center',
    borderRadius: 8,
    padding: 24,
    marginBottom: 26,
    marginHorizontal: 15,
    paddingVertical: 10,
  } as ViewStyle,
  WithdrawLimitHeaderView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  WithdrawLimitSlider: { paddingVertical: 5, marginBottom: 10 },
  WithdrawLimitDivider: {
    borderRadius: 2,
    height: 0.5,
    backgroundColor: colors.palette.greyDB,
    marginBottom: 10,
  },
  WithdrawLimitHeadingText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.black54,
  },
  WithdrawLimitText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black54,
  },
  SupportMailText: {
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
  } as TextStyle,
  LimitCancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.grey,
    marginTop: 10,
  } as ViewStyle,

  LimitProceedKYCButton: {
    marginTop: 10,
  } as ViewStyle,

  LimitCancelKYCText: {
    color: colors.palette.greyFC,
  } as TextStyle,

  LeftTextStatus: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  PopUpRowView: { flexDirection: 'row' },
  PopUpFirstColumnBoxView: {
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.grey,
    width: '50%',
    borderWidth: 0.5,
    padding: 5,
  },
  PopUpFirstColumnText: {
    color: colors.palette.black,
    alignSelf: 'center',
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.medium,
  },
  PopUpSecondColumn: {
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.grey,
    width: '50%',
    borderWidth: 0.5,
    padding: 5,
  },
  PopUpSecondColumnText: {
    color: colors.palette.black,
    alignSelf: 'center',
    fontSize: 10,
    lineHeight: 15,
  },
  PopUpFirstColumnHeader: {
    backgroundColor: colors.palette.green22,
    width: '50%',
    borderTopLeftRadius: 4,
    padding: 5,
  },
  PopUpSecondColumnHeader: {
    backgroundColor: colors.palette.redC5,
    width: '50%',
    borderTopRightRadius: 4,
    padding: 5,
  },
  PopUpHeaderText: {
    color: colors.palette.white, fontSize: 10, fontFamily: fonts.medium, alignSelf: 'center',
  },
  TableView: {
    paddingTop: 15,
  },
  PopUpText1: {
    width: '100%',
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.blue04,
  },
  PopUpText2: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.greyFC,
  },
  PopUpRightContent: { width: '95%', paddingTop: 2 },

  DetailsView: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', paddingVertical: 20 },
  ArrowView: { marginTop: 5 },
  TopOuterCircle: {
    height: 12,
    width: 12,
    borderColor: colors.palette.blue04,
    borderWidth: 2,
    borderRadius: 6,
    justifyContent: 'center',
  },
  TopInnerCircle: {
    height: 6,
    width: 6,
    borderRadius: 3,
    backgroundColor: colors.palette.blue04,
    alignSelf: 'center',
  },
  DashLine: {
    width: 1,
    height: 54.5,
    borderStyle: 'dashed',
    borderWidth: 1,
    // borderRadius: 1,
    // borderRightColor: colors.palette.transparent,
    borderColor: colors.palette.greyFC,
    marginLeft: 5,
  },
  DashLine2: {
    width: 1,
    height: 54.5,
    borderStyle: 'dashed',
    borderWidth: 1,
    // borderRadius: 1,
    // borderRightColor: colors.palette.transparent,
    borderColor: colors.palette.greyFC,
    marginLeft: 5,
  },
  BottomOuterCircle: {
    height: 12,
    width: 12,
    borderColor: colors.palette.greyFC,
    borderWidth: 2,
    borderRadius: 6,
    justifyContent: 'center',
  },
  BottomInnerCircle: {
    height: 6,
    width: 6,
    borderRadius: 3,
    backgroundColor: colors.palette.greyFC,
    alignSelf: 'center',
  },

  PopUpProcessingView: { position: 'absolute', bottom: 0, marginBottom: -20 },
  ProcessingByText: {
    color: colors.palette.black,
    fontSize: 14,
    lineHeight: 20,

  },
  ProcessingTimeText: {
    color: colors.palette.greyFC,
    fontSize: 12,
    lineHeight: 17,
  },
  FeePopUpRightContainer: { width: '95%', paddingTop: 2, paddingBottom: 30 },
  PopUpContent: {
    paddingHorizontal: 15,
    paddingBottom: 2,
    width: '100%',
    // flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
  } as ViewStyle,

  PendingStatusContainer: {
    // flexDirection: 'row',
    // justifyContent: 'flex-start',
    alignSelf: 'flex-start',
    width: 80,
  } as ViewStyle,

  PendingTextStatusContainer: {
    backgroundColor: colors.palette.orange,
    // marginTop: 8,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  } as ViewStyle,
})
