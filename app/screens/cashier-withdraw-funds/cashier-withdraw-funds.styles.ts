import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Flex: {
    flex: 1,
  } as ViewStyle,
  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 15,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    elevation: 7,
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  RupeePrefixStaticText: {
    lineHeight: 30,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    fontSize: 22,
  } as TextStyle,

  PlaceholderText: {
    fontSize: 22,
    fontFamily: fonts.regular,
    position: 'absolute',
    alignSelf: 'center',
    left: 0,
  } as TextStyle,

  BetterInputContainer: {
    marginHorizontal: 0,
    marginBottom: 0,
  } as ViewStyle,

  ContentContainer: {
    paddingTop: 10,
    paddingBottom: 62,
  } as ViewStyle,

  InstantWithdrawAvailable: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 15
  } as ViewStyle,

  EmptyView: {
    height: 15
  } as ViewStyle,

  InstantWithdrawAvailableText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black933,
    fontFamily: fonts.regular,
    fontSize: 14,
    marginHorizontal: 10,
    textAlign: 'center'
  } as TextStyle,

  WithdrawalAvailableBalance: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    marginHorizontal: 15,
  } as ViewStyle,

  WithdrawalAvailableBalanceText1: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black933,
    fontFamily: fonts.regular,
    fontSize: 16,
  } as TextStyle,

  WithdrawalAvailableBalanceText2: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black933,
    fontFamily: fonts.medium,
    fontSize: 18,
  } as TextStyle,

  WithdrawContainer: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    borderRadius: 8,
    padding: 14,
    paddingBottom: 26,
    marginBottom: 16,
    marginHorizontal: 15,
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
  } as ViewStyle,

  WithdrawLimitSlider: {
    paddingVertical: 5, marginBottom: 10
  } as ViewStyle,

  WithdrawLimitDivider: {
    borderRadius: 2,
    height: 0.5,
    backgroundColor: colors.palette.greyDB,
    marginBottom: 10,
  } as ViewStyle,

  RangeSliderWrapper: {
    marginLeft: -18 / 2,
    marginRight: -15 / 2,
  } as ViewStyle,

  WithdrawInput: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue67,
    fontFamily: fonts.regular,
    fontSize: 22,
  } as TextStyle,

  WithdrawalInputBoxContainer: {
    height: 42,
    borderBottomColor: colors.palette.greyBF,
    borderBottomWidth: 1,
    marginBottom: 20,
  } as ViewStyle,

  ButtonContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  CenteredRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  ButtonIconPosition: {
    marginLeft: 6,
  } as ViewStyle,

  ButtonTextContainer: {
    marginLeft: 10,
    flexDirection: 'column',
    flex: 1,
  } as ViewStyle,

  WithdrawalInputBox: {
    color: colors.palette.blue04,
    fontSize: 22,
    fontFamily: fonts.regular,
    height: 52,
    paddingLeft: 13,
  } as ViewStyle,

  WithdrawalButton: {
    marginTop: 14,
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.green22,
    borderRadius: 5,
    paddingVertical: 16,
    marginHorizontal: 8,
  } as ViewStyle,

  WithdrawalButtonText: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 16,
  } as TextStyle,

  BalanceDetailsContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingTop: 13,
  } as ViewStyle,

  BalanceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 15,
    padding: 0,
  } as ViewStyle,

  BalanceDetailsItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 15,
  } as ViewStyle,

  InfoIcon: {
    width: 14,
    height: 14,
  } as ViewStyle,

  TotalCashTextContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  InfoContainer: {
    minWidth: Device.horizontalScale(164),
    flexDirection: 'row',
  } as ViewStyle,

  TotalCashText: {
    color: colors.cardViewPrimaryLabelColor,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    marginRight: 10,
  } as TextStyle,

  DetailButton: {
    paddingHorizontal: 10,
  } as ViewStyle,

  TotalCashBalanceText: {
    color: colors.cardViewPrimaryLabelColor,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  SupportMailText: {
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
  } as TextStyle,

  KYCTextGreenColor: {
    color: colors.palette.green22,
  } as TextStyle,

  KYCTextRedColor: {
    color: colors.palette.red06,
  } as TextStyle,

  SmallCardView: {
    marginBottom: 10,
    height: 66,
    paddingHorizontal: 10,
    paddingVertical: 20,
    marginHorizontal: 15,
  } as ViewStyle,

  OtherGreyStaticText: {
    color: colors.cardViewPrimaryLabelColor,
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
  } as TextStyle,

  OtherGreySubText: {
    color: colors.palette.greyB3,
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
  } as TextStyle,

  ArrowContainer: {
    width: 18,
    height: 24,
    justifyContent: 'center',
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

  CurrencyText: {
    color: colors.palette.blue04,
    fontSize: 22,
    lineHeight: 22,
    fontFamily: fonts.regular,
    paddingRight: 2,
  } as TextStyle,

  AddCurrencyTextInput: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 22,
    height: 25,
    paddingHorizontal: 0,
    paddingVertical: 0,
    flex: 1,
  } as TextStyle,

  Input: {
    flexDirection: 'row',
    marginLeft: 13,
    flex: 1,
    alignItems: 'center',
    marginTop: 10,
  } as ViewStyle,

  TitleStyle: {
    position: 'absolute',
    fontFamily: fonts.regular,
    alignSelf: 'center',
    left: 0,
  } as TextStyle,

  SeparatorView: {
    backgroundColor: colors.palette.greyDB,
    height: 1,
    borderRadius: 2,
    marginVertical: 4,
  } as ViewStyle,

  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67,
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67,
  } as TextStyle,

  WithdrawalCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  Wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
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

  PopUpContent: {
    paddingHorizontal: 15,
    paddingBottom: 2,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
  } as ViewStyle,

  PendingStatusContainer: {
    alignSelf: 'flex-start',
    width: 80,
  } as ViewStyle,

  PendingTextStatusContainer: {
    backgroundColor: colors.palette.orange,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  } as ViewStyle,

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
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    alignSelf: 'center',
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
  PopUpText3: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.greyFC,
    fontWeight: 'bold'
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
    height: 198,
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
  DashLine3: {
    width: 1,
    height: 215,
    borderStyle: 'dashed',
    borderWidth: 1,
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
  FeeAlertContainer: {
    marginHorizontal: 8,
  },

  AlertContainer: {
    marginTop: 3,
    flexDirection: 'row',
  },
  AlertImage: {
    height: 16,
    width: 16,
    borderRadius: 8,
    transform: [{ rotate: '180deg' }],
  },

  AlertText: {
    fontSize: 12,
    lineHeight: 15,
    color: isDark ? colors.palette.red4E : colors.palette.redA80,
    marginLeft: 8,
  },

  RemoveFeeContainer: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  RemoveFeeText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black,
    fontSize: 12,
    fontFamily: fonts.medium,
  },
  RemoveFeeSubText: {
    color: colors.palette.grey909,
    fontSize: 12,
    marginTop: 4,
  },
  RightArrowIcon: {
    height: 24,
    width: 24,
  },
})
