import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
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
    color: colors.palette.black933,
    fontFamily: fonts.regular,
    fontSize: 16,
  } as TextStyle,

  CommissionBalanceText: {
    color: colors.palette.black933,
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
    color: colors.palette.blue67,
    fontFamily: fonts.regular,
    fontSize: 22,
    paddingBottom: 10
  } as TextStyle,

  CommsionInputPlaceholder: {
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
    color: colors.palette.blue04,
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
    backgroundColor: colors.palette.green22,
    marginRight: 10,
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
    color: colors.palette.greyFC,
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
    color: colors.palette.greyFC,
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
})
