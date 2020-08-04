import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'

export default StyleSheet.create({
  Flex: {
    flex: 1,
  },
  BalanceDetailsPosition: {
    paddingBottom: 13,
  },
  Wrapper: {
    flex: 1,
    backgroundColor: colors.palette.grey_F2,
  } as ViewStyle,
  Container: {
    paddingHorizontal: 18,
    paddingTop: 25,
    paddingBottom: 62,
  } as ViewStyle,
  WithdrawalAvailableBalance: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  } as ViewStyle,
  WithdrawalAvailableBalanceText1: {
    color: colors.palette.black_27,
    fontFamily: fonts.regular,
    fontSize: 16,
  } as TextStyle,
  WithdrawalAvailableBalanceText2: {
    color: colors.palette.black_27,
    fontFamily: fonts.medium,
    fontSize: 18,
  } as TextStyle,
  WithdrawContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    padding: 14,
    paddingBottom: 26,
    marginBottom: 10,
  } as ViewStyle,
  WithdrawalInputBoxContainer: {
    height: 42,
    borderBottomColor: colors.palette.grey_BF,
    borderBottomWidth: 1,
    marginBottom: 20,
  } as ViewStyle,
  ButtonContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  ButtonIconPosition: {
    marginLeft: 16,
  },
  ButtonTextContainer: {
    marginLeft: 10,
  },
  WithdrawalInputBox: {
    color: colors.palette.blue_04,
    fontSize: 22,
    fontFamily: fonts.regular,
    height: 52,
    paddingLeft: 13,
  } as ViewStyle,
  WithdrawalButton: {
    backgroundColor: colors.palette.green_22,
    borderRadius: 5,
    paddingVertical: 16,
  } as ViewStyle,
  WithdrawalButtonText: {
    color: colors.palette.white,
    textAlign: 'center',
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
    paddingBottom: 18,
  } as ViewStyle,
  InfoIcon: {
    width: 14,
    height: 14,
  },
  TotalCashTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,
  TotalCashText: {
    color: colors.palette.grey_6FC,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    marginRight: 10,
  } as TextStyle,
  TotalCashBalanceText: {
    color: colors.palette.black_27,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,
  KYCTextColor: {
    color: colors.palette.green_22,
  } as TextStyle,
  SmallCardView: {
    marginTop: 10,
    height: 66,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  OtherGreyStaticText: {
    color: colors.palette.grey_6FC,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  OtherGreySubText: {
    color: colors.palette.grey_B3,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,
  ArrowContainer: {
    alignItems: 'flex-end',
    flex: 1,
  } as ViewStyle,
  Arrow: {
    borderColor: colors.palette.grey_A2,
    borderTopWidth: 0,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    marginRight: 22,
    padding: 5,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
  } as TextStyle,
  CurrencyText: {
    color: colors.palette.blue_04,
    fontSize: 22,
    lineHeight: 22,
    fontFamily: fonts.regular,
    paddingRight: 2,
  } as TextStyle,

  AddCurrencyTextInput: {
    color: colors.palette.blue_04,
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
    backgroundColor: colors.palette.grey_DB,
    height: 1,
    borderRadius: 2,
    marginTop: 10,
    marginBottom: 19,
  } as ViewStyle,
})
