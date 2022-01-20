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

  Form: {
    borderRadius: 6,
    marginHorizontal: 20,
    marginTop: 14,
    paddingTop: 16
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    lineHeight: 20,
  } as TextStyle,

  Button: {
    marginHorizontal: 10,
    marginTop: 18,
    marginBottom: 22,
    backgroundColor: colors.palette.blue67,
    borderRadius: 5,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  FeaturedOffersContainer: {
    paddingBottom: 20
  } as ViewStyle,

  CouponSectionText: {
    color: colors.palette.black933,
    fontSize: 18,
    fontFamily: fonts.regular,
    marginLeft: 16,
    marginTop: 20
  } as TextStyle,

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
    backgroundColor: colors.screenBackgroundColorHigh,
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

  CarouselCard: {
    paddingHorizontal: 10,
    paddingTop: 30,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15,
    marginTop: 8,
    width: 290,
  } as ViewStyle,

  GameTypeBadge: {
    position: 'absolute',
    top: 0,
    left: -15,
    zIndex: 2,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  FeaturedText: {
    lineHeight: 8,
    marginLeft: 25,
    color: colors.palette.greyF2,
    fontSize: 8,
    fontFamily: fonts.medium,
  } as TextStyle,

  Ribbon: {
    position: 'absolute',
    top: 11,
    left: -8,
  } as ViewStyle,

  RibbonLower: {
    height: 5,
    width: 6,
    backgroundColor: colors.palette.black20,
    position: 'absolute',
    bottom: 11,
    left: 9,
    transform: [{ rotate: '13deg' }],
  } as ViewStyle,

  RibbonUpper: {
    height: 34,
    width: 84
  } as ViewStyle,

  PaginationContainer: {
    paddingTop: 0,
    marginBottom: 20,
    height: 20
  } as ViewStyle,

  PromoCodeWrapper: {
    borderWidth: 1,
    borderStyle: 'dashed',
    paddingHorizontal: 10,
    backgroundColor: colors.palette.blueFFF,
    borderColor: colors.palette.blue67,
    justifyContent: 'center'
  } as ViewStyle,

  CodeText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.blue67,
    lineHeight: 20,
  } as TextStyle,

  ApplyButtonWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 5
  } as ViewStyle,

  ApplyButton: {
    backgroundColor: colors.palette.green22,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    width: 80,
    height: 30
  } as ViewStyle,

  ApplyButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20,
  } as TextStyle,

  PromoCardBottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.palette.greyA2,
    paddingTop: 5
  } as ViewStyle,

  PromoCardBottomValueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  MinDepositContainer: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 5
  } as ViewStyle,

  PromoInfoTitleText: {
    color: colors.palette.greyA2,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  PromoDescriptionContainer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.palette.greyA2,
    minHeight: 50,
    paddingTop: 5,
    flexDirection: 'row',
  } as ViewStyle,

  PromoTitleText: {
    color: colors.palette.black,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    marginVertical: 8
  } as TextStyle,

  PromoDescriptionText: {
    color: colors.palette.black,
    fontSize: 14,
    lineHeight: 21,
    fontFamily: fonts.bold,
    marginLeft: 5,
    marginRight: 10,
  } as TextStyle,

  PromoInfoInfoText: {
    color: colors.palette.black,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  PromoExpiryText: {
    color: colors.palette.redD5,
    fontSize: 10,
    lineHeight: 12,
  } as TextStyle,

  MainCardView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15,
    marginBottom: 20,
  } as ViewStyle,

  LimitsCardView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15,
    marginBottom: 16,
    marginTop: 16,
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

  completeKYCButton: {
    height: 21,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    marginRight: 25
  },

  completeKYCText: {
    color: colors.palette.blue04,
    fontSize: 12,
    fontFamily: fonts.regular,
  },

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
    alignItems: 'center',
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
    marginTop: 10,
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

  CouponCodeApplyText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 14,
  } as TextStyle,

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

  CardIconOffsetContainer: {
    marginLeft: 6,
  } as ViewStyle,

  CardIconOffset: {
    height: 24,
    width: 24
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

  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  SectionHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-around',
    marginHorizontal: 16,
  } as ViewStyle,

  SectionHeaderTextContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  } as ViewStyle,

  SectionMainTitle: {
    color: colors.palette.black933,
    fontSize: 18,
    fontFamily: fonts.medium,
  } as TextStyle,

  SectionHeaderRedirectionContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 6,
    marginTop: 4,
  } as ViewStyle,

  SectionRedirectionText: {
    fontSize: 14,
    marginRight: 8,
    color: colors.palette.greyD4D,
  } as TextStyle,

  FeaturedCarouselContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
})
