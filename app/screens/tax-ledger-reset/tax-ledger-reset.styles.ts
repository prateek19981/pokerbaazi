import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ScreenContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: Device.tableTabsTop + 40,
    bottom: 0
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.blue04
  },

  PreDeductionHeaderContainer: {
    backgroundColor: colors.palette.blue04
  },

  ScrollView: {
    paddingBottom: 50
  },

  TDSApplicableContainer: {
    backgroundColor: colors.palette.whiteO1,
    borderRadius: 16,
    margin: 16,
    padding: 16,
    alignItems: 'center'
  },

  PostDeductionTDSApplicableContainer: {
    backgroundColor: colors.palette.whiteO1,
    borderRadius: 16,
    margin: 16,
    padding: 16,
    paddingBottom: 12,
    alignItems: 'center'
  },

  HeightGap: {
    height: 12
  },

  TdsApplicableAmount: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 24
  },

  TdsApplicableSubText: {
    color: colors.palette.greyBDB,
    fontSize: 10,
    lineHeight: 16,
    textAlign: 'center'
  },

  TdsDeductionMsg: {
    color: colors.palette.greyF3F,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 8,
    marginHorizontal: Device.screenWidth * 0.06,
    textAlign: 'center'
  },

  HowThisWorksButton: {
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 6,
    backgroundColor: colors.palette.blue74F
  },

  HowThisWorksText: {
    color: colors.palette.greyF2,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16,
    marginRight: 7
  },

  DefinitionContainer: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.whiteF9,
    marginTop: 24
  },

  MarginTopZero: {
    marginTop: 0
  },

  TaxLedgerQueAns: {
    marginVertical: 4
  },

  TaxLedgerQue: {
    fontSize: 16,
    color: colors.palette.grey373,
    fontFamily: fonts.medium
  },

  TaxLedgerAns: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.palette.gre7A7,
    marginTop: 8
  },

  BreakupContainer: {
    paddingTop: 20,
    paddingHorizontal: 16
  },

  HowThisIsCalculatedText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.grey373,
    marginBottom: 16
  },

  BreakupDataContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.black10,
    paddingHorizontal: 16,
    paddingVertical: 16
  },

  BreakupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4
  },

  PostDeductionBreakupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4
  },

  RowWithFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },

  BreakupRowTitle: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey646
  },

  BreakupRowAmount: {
    color: colors.palette.grey373,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium
  },

  PostDeductionBreakupRowTitle: {
    fontSize: 12,
    color: colors.palette.greyE9E,
    flex: 1
  },

  PostDeductionBreakupRowAmount: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 16
  },

  AmountTypeContainer: {
    backgroundColor: colors.palette.blue220,
    marginLeft: 8,
    borderRadius: 4
  },

  AmountType: {
    fontSize: 12,
    color: colors.palette.grey646
  },

  Flex1: {
    flex: 1
  },

  NetWinningsContainer: {
    borderWidth: 1,
    borderRadius: 4,
    borderColor: colors.palette.blue220,
    backgroundColor: colors.palette.blue220,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 11,
    marginBottom: 16
  },

  NetWinningsText: {
    color: colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16
  },

  NetWinningsAmount: {
    color: colors.palette.black212,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.semibold
  },

  TdsDeductionDetailContainer: {
    backgroundColor: colors.palette.whiteF9,
    padding: 16,
    flexDirection: 'row',
    borderRadius: 8
  },

  TdsDeductionDetailItem: {
    flex: 1
  },

  Separator: {
    width: 1,
    height: '100%',
    backgroundColor: colors.palette.black10,
    marginHorizontal: 20
  },

  TdsDeductionAmount: {
    color: colors.palette.redF27,
    fontSize: 16,
    fontFamily: fonts.semibold
  },

  TdsDeductionText: {
    color: colors.palette.black212,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 8
  },

  TdsCarriedForwardAmount: {
    color: colors.palette.green4E,
    fontSize: 16,
    fontFamily: fonts.semibold
  },

  DownloadStatementButton: {
    marginTop: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.palette.black10,
    backgroundColor: colors.palette.whiteF9
  },

  DownloadCircularButton: {
    borderRadius: 8,
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.palette.black10,
    backgroundColor: colors.palette.whiteF9
  },

  DownloadCircularText: {
    color: colors.palette.black,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginLeft: 8,
  },

  DownloadText: {
    marginLeft: 7,
    color: colors.palette.black212,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium
  },

  TipsContainer: {
    marginTop: 24,
    marginHorizontal: 16,
    padding: 16,
    backgroundColor: colors.palette.orange242,
    borderRadius: 8
  },

  TipsContainerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  TipsHeading: {
    color: colors.palette.grey373,
    fontSize: 16,
    fontFamily: fonts.medium,
    marginLeft: 12,
  },

  BulletPoint: {
    fontSize: 4,
    marginTop: 10,
    marginRight: 10,
    color: colors.palette.grey646,
  } as TextStyle,

  FlexDirectionRow: {
    flexDirection: 'row',
    marginVertical: 4,
  } as ViewStyle,

  Tips: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.palette.grey646,
  },

  FaqsContainer: {
    marginTop: 24,
    marginHorizontal: 16
  },

  FaqsHeading: {
    color: colors.palette.grey373,
    fontSize: 16,
    fontFamily: fonts.medium
  },

  QuestionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },

  QuestionText: {
    flex: 1,
    fontSize: 14,
    color: colors.palette.grey373,
    marginRight: 6,
    fontFamily: fonts.medium,
  },

  AnswerText: {
    marginTop: 16,
    fontSize: 14,
    lineHeight: 21,
    color: colors.palette.gre7A7,
    marginRight: 10,
  },

  ArrowIcon: {
    height: 20,
    width: 20,
  } as ImageStyle,

  ArrowIconRotate: {
    transform: [{ rotate: '180deg' }],
  } as ImageStyle,

  TdsBreakupContainer: {
    paddingHorizontal: 16,
    paddingBottom: 19,
    paddingTop: 5,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyF2
  },

  WithdrawalTdsBreakupContainer: {
    backgroundColor: colors.palette.whiteF9,
    borderRadius: 8,
    marginTop: 16,
    paddingTop: 8,
    paddingBottom: 16
  },

  WithdrawalBreakupSeparator: {
    borderBottomColor: colors.palette.black10,
    borderBottomWidth: 1
  },

  WithdrawalBreakupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    marginHorizontal: 16
  },

  WithdrawalNetWinningsContainer: {
    borderTopWidth: 1,
    borderTopColor: colors.palette.black10,
    paddingHorizontal: 16,
    paddingTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  WithdrawalNetWinningsText: {
    color: colors.palette.black212,
    fontFamily: fonts.medium,
    flex: 1
  },

  WithdrawalNetWinningsAmount: {
    color: colors.palette.black212,
    fontFamily: fonts.semibold
  },
})
