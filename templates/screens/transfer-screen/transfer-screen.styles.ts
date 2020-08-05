import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'

export default StyleSheet.create({
  Flex: {
    flex: 1,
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
  ButtonIconPosition: {
    marginLeft: 16,
  },
  ButtonTextContainer: {
    marginLeft: 10,
  },
  WithdrawalButton: {
    backgroundColor: colors.palette.green_22,
    borderRadius: 5,
    paddingVertical: 16,
  } as ViewStyle,
  WithdrawalButtonText: {
    color: colors.palette.white,
    textAlign: 'center',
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
})
