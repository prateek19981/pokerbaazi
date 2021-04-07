import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ScrollableContainer: {
    justifyContent: 'flex-start',
    marginHorizontal: 15,
    paddingBottom: 113,
  },
  Flex: {
    flex: 1,
  },
  ContentContainer: {
  } as ViewStyle,
  PaddingBottom: {
    height: 20
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  } as ViewStyle,

  Absolute: {
    position: 'absolute',
  },
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  KeyboardView: {
    flex: 1
  } as ViewStyle,

  CashBalanceTitle: {
    flex: 0.5,
    alignItems: 'flex-start',
  } as ViewStyle,

  CashBalanceValue: {
    flex: 0.5,
    alignItems: 'flex-end',
  } as ViewStyle,

  CashBalanceHeader: {
    flexDirection: 'row',
    height: 22,
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 15
  } as ViewStyle,

  StaticText: {
    color: colors.palette.black27,
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 19,
  } as TextStyle,

  BalanceText: {
    color: colors.palette.black27,
    fontSize: 18,
    lineHeight: 22,
    fontFamily: fonts.medium,
  } as TextStyle,

  MainCardView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15
  } as ViewStyle,

  InternalCardView: {
    marginTop: 16,
    paddingVertical: 14,
  } as ViewStyle,

  SpaceBetweenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  ButtonIconPosition: {
    marginLeft: 6,
  },

  ButtonTextContainer: {
    marginLeft: 10,
  },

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

  SmallCardView: {
    marginBottom: 10,
    height: 66,
    paddingHorizontal: 10,
    paddingVertical: 20,
    marginHorizontal: 15
  } as ViewStyle,

  OtherGreyStaticText: {
    color: colors.palette.grey61,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  OtherGreySubText: {
    color: colors.palette.greyB3,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
  } as TextStyle,

  FirstDetailView: {
    marginRight: 11,
    marginLeft: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 17,
  } as ViewStyle,

  SecondDetailView: {
    marginTop: 17,
    marginRight: 11,
    marginLeft: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 17,
  } as ViewStyle,

  ThirdDetailView: {
    marginTop: 16,
    marginRight: 11,
    marginLeft: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 17,
  } as ViewStyle,

  AmountText: {
    color: colors.palette.black27,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
  } as TextStyle,

  GreenText: {
    color: colors.palette.green22,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
  } as TextStyle,

  CouponContainer: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 50,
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
    height: 32,
  } as ViewStyle,

  AddDefaultMoneyView: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: Device.horizontalScale(96),
    borderRadius: 2,
    borderColor: colors.palette.blue04,
    borderWidth: 1,
  } as ViewStyle,

  AddDefaultMoneyText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
  } as TextStyle,

  AddCashText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19,
  } as TextStyle,

  AddCashButton: {
    height: 50,
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  } as ViewStyle,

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

  CurrencyText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 22,
    lineHeight: 27,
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

  CrossButtonView: {
    position: 'absolute',
    right: 4,
    paddingLeft: 40,
    paddingVertical: 6
  } as ViewStyle,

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
    marginBottom: 10
  } as ViewStyle,

  BetterInputContainer: {
    flex: 1,
    marginHorizontal: 0,
    marginBottom: 0,
  } as ViewStyle,

  CouponCodeText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    paddingRight: 22,
    paddingLeft: 4
  } as TextStyle,

  CardContainer: {
    height: 66,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  CardIconOffset: {
    marginLeft: 6,
  },

  Input: {
    flexDirection: 'row',
    marginLeft: 13,
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  TitleStyle: {
    fontSize: 22,
    fontFamily: fonts.regular,
    position: 'absolute',
    alignSelf: 'center',
    left: 0,
  } as TextStyle,

  TextInput: {
    fontFamily: fonts.regular,
    paddingVertical: 0,
    fontSize: 22,
    paddingHorizontal: 0,
    color: colors.palette.blue04,
  } as TextStyle,

  MobilePrefixContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  MobilePrefix: {
    flex: 0.08,
    justifyContent: 'center',
  } as ViewStyle,

  MobilePrefixStaticText: {
    lineHeight: 30,
    color: colors.palette.blue04,
    fontSize: 22,
  } as TextStyle,

  AnimatedView: {
    flex: 1,
    alignSelf: 'flex-end',
    justifyContent: 'flex-end'
  } as ViewStyle,
})
