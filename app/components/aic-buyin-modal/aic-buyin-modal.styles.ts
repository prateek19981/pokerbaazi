import { fonts, colors } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    gap: 16
  } as ViewStyle,
  Pattern: {
    position: 'absolute',
    height: 170,
    width: 220,
    right: -10,
    top: -30
  } as ImageStyle,

  Logo: {
    width: 60,
    height: 60
  } as ImageStyle,

  HeaderText: {
    flex: 2,
    fontFamily: fonts.semibold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0.09
  } as TextStyle,

  SeparatorView: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.palette.gre7A7
  } as ViewStyle,

  ContentContainer: {
    padding: 16,
    gap: 12
  } as ViewStyle,

  ContentView: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginTop: 12,
    backgroundColor: colors.palette.whiteF3,
    borderRadius: 12
  } as ViewStyle,

  SubHeading: {
    fontFamily: fonts.bold,
    fontSize: 14
  } as TextStyle,

  PriceView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16
  } as ViewStyle,

  DiscountPriceView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  PriceText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.gre7A7
  } as TextStyle,

  MemberIcon: {
    width: 24,
    height: 24
  } as ImageStyle,

  ArrowIcon: {
    width: 60,
    height: 6
  } as ImageStyle,

  CashIcon: {
    width: 24,
    height: 14
  } as ImageStyle,

  AmountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  AmountIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  OriginalPrice: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.palette.grey373,
    textDecorationLine: 'line-through'
  },
  DiscountPrice: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.palette.grey373
  } as TextStyle,

  BenefitsView: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16
  } as ViewStyle,

  BenefitsList: {
    marginTop: 16,
    gap: 16
  } as ViewStyle,

  BenefitsText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.gre7A7
  },
  TextButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18
  } as ViewStyle,

  TextBtnText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.grey373
  } as TextStyle,

  Tandc: {
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 5,
    // marginVertical: 1
  },

  LockIcon: {
    width: 14,
    height: 14
  } as ImageStyle,

  JoinButton: {
    flex: 1,
    backgroundColor: colors.palette.yellowB5,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48
  } as ViewStyle,
  JoinText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.white
  }

})
