import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    justifyContent: 'space-between',
    flex: 1
  },
  SupportMailText: {
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
  } as TextStyle,
  BankDetailsContainer: {
    backgroundColor: colors.palette.greyF2,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    width: '100%'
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
    color: colors.palette.black80
  },
  BankDetailsSubTextRight: {
    fontSize: 11,
    color: colors.palette.black80,
    flex: 1,
    textAlign: 'right'
  },
  FontMedium: {
    fontFamily: fonts.medium
  },
  BottomCTAContainer: {
    paddingHorizontal: 8,
    paddingTop: 16,
    paddingBottom: 50,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    borderRadius: 0
  },
  InvoiceButton: {
    // paddingVertical: 12,
    flex: 1,
    borderColor: colors.palette.blue67,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    minHeight: 48
  },
  RepeatButton: {
    // paddingVertical: 12,
    flex: 1,
    backgroundColor: colors.palette.blue67,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    minHeight: 48
  },
  Gap: {
    width: 16
  },
  InvoiceText: {
    color: colors.palette.blue67,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  RepeatText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },

  BreakupContainer: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: colors.palette.whiteF9,
    borderRadius: 8,
    paddingTop: 5
  },

  CashbackContainer: {
    borderTopWidth: 1,
    borderColor: colors.palette.greyF2,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16
  } as ViewStyle,

  CoinsMadeContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.whiteF4,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16
  },

  CashbackDetailsContainer: {
    borderRadius: 8,
    backgroundColor: colors.palette.whiteF9,
    marginTop: 16
  },

  CashbackRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16
  } as ViewStyle,

  CashbackSeparator: {
    height: 1,
    marginHorizontal: 16,
    backgroundColor: colors.palette.black05
  },

  NetCashbackSeparator: {
    height: 1,
    backgroundColor: colors.palette.black05
  },

  CashbackDashedSeparator: {
    color: colors.palette.black10,
    marginHorizontal: 16
  },

  CoinsMadeTitle: {
    fontSize: 14,
    color: isDark ? colors.palette.white : colors.palette.black212,
  },

  CoinsMadeValue: {
    fontSize: 16,
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontFamily: fonts.medium,
  } as TextStyle,

  Title: {
    fontSize: 12,
    color: isDark ? colors.palette.white : colors.palette.black212,
  } as TextStyle,

  Value: {
    fontSize: 14,
    color: isDark ? colors.palette.white : colors.palette.black212,
  } as TextStyle,

  NetTitle: {
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 14
  } as TextStyle,

  NetValue: {
    fontFamily: fonts.semibold,
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 14
  } as TextStyle,

  DeductionValue: {
    fontSize: 14,
    lineHeight: 16.8,
    color: isDark ? colors.palette.white : colors.palette.black80,
    fontFamily: fonts.medium,
    marginTop: 4
  } as TextStyle,

  MarginTop: {
    marginTop: -7
  } as ViewStyle,

  TourneyDetailsContainer: {
    marginHorizontal: 16
  },

  TourneySuccessNoteContainer: {
    marginTop: 16,
    borderRadius: 8,
    backgroundColor: colors.palette.greenED,
    paddingVertical: 16,
    paddingHorizontal: 24
  },

  TourneySuccessNote: {
    color: colors.palette.grey373,
    textAlign: 'center'
  },

  TourneyCongratsText: {
    color: colors.palette.green22,
    fontFamily: fonts.medium
  },

  BuyInDetailsContainer: {
    backgroundColor: colors.palette.redFFF,
    borderRadius: 8,
    borderColor: colors.palette.greyF2,
    borderWidth: 1,
    marginTop: 16,
  },

  TourneyBuyIn: {
    paddingVertical: 22,
    paddingHorizontal: 26,
    flexDirection: 'row',
    alignItems: 'center'
  },

  TourneyTickets: {
    paddingVertical: 16,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center'
  },

  TourneyTicketDetails: {
    marginLeft: 14
  },

  TourneyTicketsHeading: {
    color: colors.palette.black80,
    marginTop: 6
  },

  TourneyTicketSourceValue: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold
  },

  TourneyTicketSubHeading: {
    color: colors.palette.black212
  },

  TourneySeparator: {
    color: colors.palette.greyD0
  },

  MyWinningsContainer: {
    backgroundColor: colors.palette.greenF9,
    borderRadius: 8,
    borderColor: colors.palette.greyF2,
    borderWidth: 1,
    marginTop: 16,
    paddingVertical: 22,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center'
  },

  MyWinningDetails: {
    marginLeft: 12
  },

  BuyInDetails: {
    marginLeft: 18
  },

  TourneyDetailsValue: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold
  },

  TourneyDetailsHeading: {
    color: colors.palette.black80,
    marginTop: 4,
    fontSize: 12,
    textAlignVertical: 'center',
    flex: 1
  },

  TourneyDetailsSubHeading: {
    color: colors.palette.black80,
    marginTop: 4,
    fontSize: 11
  },

  ConfettiLottieContainer: {
    position: 'absolute',
    // bottom: 0,
    transform: [{ scale: 2 }],
    zIndex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ConfettiLottie: {
    width: '100%',
    height: '100%',
  },

  TourneyItemsGap: {
    width: 8
  },

  TourneyItemsContainer: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },

  TourneyItems: {
    borderRadius: 8,
    borderColor: colors.palette.greyF2,
    borderWidth: 1,
    paddingTop: 4,
    paddingBottom: 8,
    flex: 1,
    alignItems: 'center',
    height: '100%'
  },

  TourneyItemsIcon: {
    marginBottom: 4
  },

  TotalEntries: {
    backgroundColor: colors.palette.whiteF4,
  },

  MyRank: {
    backgroundColor: colors.palette.blueF4
  },

  PrizePool: {
    backgroundColor: colors.palette.redFFF
  },

  MyWinnings: {
    backgroundColor: colors.palette.greenF9
  },

  TicketContainer: {
    marginTop: 16,
    padding: 5
  },

  TicketDetailsContainer: {
    paddingHorizontal: 30,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },

  MyWinningsTicket: {
    backgroundColor: colors.palette.greenF9,
    paddingVertical: 6,
    alignItems: 'center'
  },

  RightContainer: {
    flex: 1,
    paddingLeft: 19
  } as ViewStyle,

  TournamentName: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: isDark ? colors.palette.white : colors.palette.black212,
    marginBottom: 9,
  } as TextStyle,

  TournamentDate: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: isDark ? colors.palette.greyD3D : colors.palette.black80,
    marginRight: 8
  } as TextStyle,

  TournamentTime: {
    fontFamily: fonts.regular,
    lineHeight: 16,
    fontSize: 12,
    color: isDark ? colors.palette.white : colors.palette.black2E,
  },

  TournamentRankBadge: {
    position: 'absolute',
    top: -6,
    right: 2,
    flexDirection: 'row',
    alignItems: 'center'
  },

  Date: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  Gradient: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  LeaderBoardDetailsContainer: {
    marginTop: 10,
    marginHorizontal: 16,
    marginBottom: 8
  },

  LBSubDetailsContainer: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center'
  },

  LBSubItems: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%'
  },

  LBSubItemDetails: {
    marginLeft: 4
  },

  LBMoneyIcon: {
    marginTop: 4,
    marginBottom: 8
  },

  LBCoinsIcon: {
    marginTop: 12,
    marginBottom: 13
  },

  LBDateContainer: {
    borderRadius: 54,
    marginHorizontal: 32,
    backgroundColor: colors.palette.greyF2,
    paddingVertical: 4,
    marginTop: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },

  LBDateText: {
    marginLeft: 4,
    color: colors.palette.grey909,
    fontSize: 12
  },

  LBClockIcon: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 10
  },

  GamePlayListItemContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    marginHorizontal: 16,
    marginTop: 12
  },

  MoreButtonContainer: {
    height: 12,
    alignItems: 'center'
  },

  MoreButton: {
    position: 'absolute',
    bottom: -12,
    paddingVertical: 4,
    paddingLeft: 12,
    paddingRight: 10,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: colors.palette.blue430,
    backgroundColor: colors.palette.blueF4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },

  MoreText: {
    color: colors.palette.blue67,
    marginRight: 4
  },

  GameplayTransactionsSeparator: {
    marginTop: 24,
    height: 1,
    width: '100%',
    backgroundColor: colors.palette.greyF2
  },

  StacksItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    marginHorizontal: 16
  },
  StacksItemSeparator: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.greyD0
  },
  Heading: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  AmountDetails: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },
  HeadingText: {
    color: colors.palette.black212,
    flex: 1
  },
  TransactionTimeText: {
    fontSize: 11,
    color: colors.palette.grey909,
    flex: 1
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
  Flex1: {
    flex: 1
  },
  GameplayStacksResetContainer: {
    backgroundColor: colors.palette.whiteF9,
    marginTop: 16
  },
  GameplayStacksResetHeading: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyD0
  },
  GameplayStacksResetHeadingText: {
    color: colors.palette.grey373,
    fontFamily: fonts.medium
  },
  TaxesBreakupContainer: {
    paddingHorizontal: 12,
    borderRadius: 4,
    backgroundColor: colors.palette.black2120,
    paddingVertical: 4,
    marginHorizontal: 16
  },
  TaxesItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  } as ViewStyle,
  BreakupDetailTexts: {
    color: colors.palette.gre7A7,
    fontSize: 12
  },
  BreakupDetailValues: {
    color: colors.palette.gre7A7
  },

  FreeText: {
    color: colors.palette.green4E,
    fontFamily: fonts.medium
  },

  FeeRefunded: {
    textDecorationLine: 'line-through'
  },
  WithdrawBreakupContainer: {
    marginHorizontal: 16,
    backgroundColor: colors.palette.whiteF9,
    marginTop: 16
  },
  WithdrawRequestedContainer: {
    paddingTop: 16,
    paddingBottom: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.black05,
    flexDirection: 'row',
    alignItems: 'center'
  },
  WithdrawBreakupKey: {
    color: colors.palette.black18,
    fontSize: 12,
    flex: 1
  },
  WithdrawBreakupValue: {
    color: colors.palette.black18
  },
  WithdrawFeeContainer: {
    paddingVertical: 8,
    marginHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.black05,
    flexDirection: 'row',
    alignItems: 'center'
  },
  WithdrawBreakupDetailsContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.black05,
    paddingBottom: 8
  },
  TaxesContainer: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  TotalAmountContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  TotalAmountPaidText: {
    color: colors.palette.black212,
    fontFamily: fonts.medium,
    flex: 1
  },
  TotalAmountPaidValueText: {
    color: colors.palette.black212,
    fontFamily: fonts.semibold
  },

  InstantWithdrawBackground: {
    position: 'absolute',
    top: -10,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center'
  },
  InstantWithdrawText: {
    fontSize: 10,
    color: colors.palette.black141,
    fontFamily: fonts.medium,
    paddingLeft: 22,
    paddingRight: 8,
    paddingVertical: 4
  },

  LineThrough: {
    textDecorationLine: 'line-through'
  },

  DepositTimerContainer: {
    backgroundColor: colors.palette.whiteED,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8
  },

  DepositTimerText: {
    color: colors.palette.redF27,
    marginLeft: 4
  },
  FailedTextContainer: {
    backgroundColor: colors.palette.pink252,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginHorizontal: 16,
    marginTop: 8
  },
  FailedText: {
    color: colors.palette.grey373,
    fontSize: 12,
    lineHeight: 18,
    flex: 1
  },

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  TransactionId: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey373,
    marginRight: 4,
    flex: 1
  },

  DottedLine: {
    color: colors.palette.greyD0,
    fontSize: 20,
    opacity: 0.5,
    marginTop: -7
  },

  CopiedText: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    marginLeft: 4
  },

  TransactionStatusBreakupContainer: {
    marginHorizontal: 16
  },

  StatusTextStyle: {
    fontSize: 14,
    marginVertical: 8
  },

  BonusRewardDetailsContainer: {
    borderRadius: 8,
    marginHorizontal: 16,
    borderWidth: 0.5,
    borderColor: colors.palette.yellow46,
    backgroundColor: colors.palette.yellowF3
  },

  RewardDeatilsBg: {
    borderColor: colors.palette.brown7C,
    backgroundColor: colors.palette.whiteCF0
  },

  RewardsValue: {
    color: colors.palette.brown7C
  },

  BonusRewardDetails: {
    padding: 16,
    alignItems: 'center'
  },

  BonusDetailTitle: {
    color: colors.palette.grey373,
    lineHeight: 21
  },

  BonusDetailValue: {
    color: colors.palette.orangeD1,
    lineHeight: 21,
    fontFamily: fonts.medium
  },

  BonusDetailsExtra: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
    marginBottom: 16,
    marginHorizontal: 16
  },

  BonusExttaDetailTitle: {
    color: colors.palette.black212,
    fontSize: 16,
    lineHeight: 21,
    flex: 1
  },

  BonusExttaDetailValue: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 24,
  },

  InstantWithdrawMessageContainer: {
    backgroundColor: colors.palette.orange248,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  WithdrawMessageText: {
    color: colors.palette.grey373,
    fontSize: 12,
    flex: 1
  },
  WithdrawFeeRefundContainer: {
    backgroundColor: colors.palette.greenED,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginHorizontal: 16
  },

  Timer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.redF27,
    backgroundColor: colors.palette.redFFF,
    // paddingHorizontal: 12,
    paddingVertical: 5,
    marginLeft: 16,
    width: 69,
    justifyContent: 'center',
    alignItems: 'center'
  },

  StandardWithdrawTimer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.redF27,
    backgroundColor: colors.palette.redFFF,
    // paddingHorizontal: 12,
    paddingVertical: 5,
    marginLeft: 16,
    // width: 69,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 13
  },

  TimerText: {
    color: colors.palette.redF27,
    fontSize: 12
  },

  TdsText: {
    color: colors.palette.black80,
    fontSize: 10,
    flex: 1,
    lineHeight: 15
  },
  TdsApplicable: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: "center",
    backgroundColor: colors.palette.white,
    paddingVertical: 8,
    marginHorizontal: 16,
    paddingHorizontal: 14,
    borderRadius: 8,
    // marginTop: 10,
    borderColor: colors.palette.greyE9E,
    borderWidth: 1,
    marginBottom: 4,
  },
  TdsApplicableIcon: {
    marginRight: 4,
  },
  DeductionContainer: {
    paddingTop: 9,
    paddingLeft: 16,
    flexDirection: "row",
    // alignItems:"center"
  },
  DeductionText: {
    color: colors.palette.grey909,
    fontSize: 12,
    paddingRight: 4
  },
  ToBeCalculatedText: {
    fontSize: 14,
    color: colors.palette.black212,
  },
  RevertContainer: {
    flex: 1,
    paddingBottom: 50,
  },
  RevertMessageContainer: {
    paddingBottom: 4,
  },
  PaddingReset: {
    paddingTop: 0,
    paddingHorizontal: 0,
  },
  RevertMsgText: {
    textAlign: "center",
    fontFamily: fonts.medium,
    fontSize: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    color: colors.palette.blue04,
  }
})
