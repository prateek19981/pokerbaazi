import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  MainCardView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    // justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15,
  } as ViewStyle,

  CouponContainer: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 50,
  } as ViewStyle,

  TextInput: {
    fontFamily: fonts.regular,
    paddingVertical: 0,
    fontSize: 22,
    paddingHorizontal: 0,
    color: colors.palette.blue04,
  } as TextStyle,

  TitleStyle: {
    fontSize: 22,
    fontFamily: fonts.regular,
    position: 'absolute',
    alignSelf: 'center',
    left: 0,
  } as TextStyle,

  BetterInputContainer: {
    flex: 1,
    marginHorizontal: 0,
    marginBottom: 0,
  } as ViewStyle,

  MobilePrefixStaticText: {
    lineHeight: 30,
    color: colors.palette.blue04,
    fontSize: 22,
  } as TextStyle,

  CouponView: {
    flexDirection: 'row',
    height: 35,
    minWidth: 60,
    borderColor: colors.palette.blue04,
    borderRadius: 6,
    borderWidth: 1,
    marginRight: -5,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginBottom: 10,
  } as ViewStyle,

  CouponCodeText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    paddingRight: 22,
    paddingLeft: 4,
  } as TextStyle,

  CrossButtonView: {
    position: 'absolute',
    right: 4,
    paddingLeft: 40,
    paddingVertical: 6,
  } as ViewStyle,

  SeparatorView: {
    backgroundColor: colors.palette.greyDB,
    height: 1,
    borderRadius: 2,
    marginTop: 4,
  } as ViewStyle,

  AddDefaultMoneyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
    flexWrap: 'wrap',
  } as ViewStyle,

  AddDefaultMoneyView: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: Device.horizontalScale(96),
    borderRadius: 2,
    borderColor: colors.palette.blue04,
    borderWidth: 1,
    marginBottom: 10,
  } as ViewStyle,

  AddDefaultMoneyText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
  } as TextStyle,

  AddCashButton: {
    height: 50,
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  } as ViewStyle,

  AddCashText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19,
  } as TextStyle,

  DescriptiveText: {
    color: colors.palette.greyB3,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
    marginTop: 18,
  } as TextStyle,

  DescriptionCardContainer: {
    marginLeft: 10,
  } as ViewStyle,

  DescriptiveRedText: {
    color: colors.palette.redD5,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
  } as TextStyle,

  BottomArrowView: {
    paddingLeft: 20,
    paddingVertical: 15,
    paddingTop: 30,
    width: '100%',
  } as ViewStyle,

  BottonArrowTextView: {
    paddingVertical: 10,

  } as ViewStyle,

  ArrowText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    justifyContent: 'center',
    width: '80%',
    textAlign: 'center',
  } as TextStyle,

  WithdrawArrowView: {
    paddingLeft: '40%',
  } as ViewStyle,

})
