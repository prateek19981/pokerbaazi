import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  BalanceFieldContainer: {
    marginTop: 20,
  } as ViewStyle,

  BalanceFieldSubContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  GreyedOutButton: {
    opacity: 0.6
  } as ViewStyle,

  OtherBalanceCardView: {
    paddingHorizontal: 10,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15,
    paddingBottom: 20
  } as ViewStyle,

  BonusCardView: {
    paddingHorizontal: 10,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15,
    paddingBottom: 20,
    marginVertical: 8
  } as ViewStyle,

  ContentText: {
    color: colors.palette.greyFC,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'justify',
    marginRight: 6,
  },

  FieldLabel: {
    color: colors.palette.greyFC,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'justify',
    marginRight: 6,
    maxWidth: Device.isSmallScreen ? Device.horizontalScale(80) : 150
  },

  CardsContainer: {
    marginTop: 30,
  },

  RightComponent: {
    width: 85,
    height: 25,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  RightComponentText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  VerifyButton: {
    height: 21,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
  },

  VerifyNowText: {
    color: colors.palette.blue04,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'justify',
  },

  CardView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15,
  },

  CardViewCommission: {
    marginTop: 20,
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15,
    alignItems: 'center',
  } as ViewStyle,

  CardViewContentContainer: {
    width: '100%',
  },

  CardViewContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  LeftColumn: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  FieldTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  BuyInIcon: {
    width: 24,
    height: 24,
    marginRight: 9,
  },

  ChipIcon: {
    width: 24,
    height: 24,
    marginRight: 9,
  },

  InfoIcon: {
    width: 14,
    height: 14,
    marginRight: 11,
  },

  ScrollableContainer: {
    justifyContent: 'flex-start',
    marginHorizontal: 15,
    paddingBottom: 113,
  },
  Flex: {
    flex: 1,
  },

  PaddingBottom: {
    height: 20,
  } as ViewStyle,

  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67
  } as TextStyle,

  Absolute: {
    position: 'absolute',
  },
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  CashBalanceTitle: {
    flex: 0.5,
    alignItems: 'flex-start',
  } as ViewStyle,

  OthersTitleWrapper: {
    flex: 0.5,
    alignItems: 'flex-start',
    // marginHorizontal: 15,
    // marginBottom: 8
  } as ViewStyle,

  CashBalanceValue: {
    flex: 0.5,
    alignItems: 'flex-end',
  } as ViewStyle,

  BalanceText: {
    color: colors.palette.black27,
    fontSize: 18,
    lineHeight: 22,
    fontFamily: fonts.medium,
  } as TextStyle,

  SectionHeader: {
    flexDirection: 'row',
    height: 22,
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 15,
  } as ViewStyle,

  StaticText: {
    color: colors.palette.black27,
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 19,
  } as TextStyle,

  MainCardView: {
    height: 273,
    marginTop: 7,
    paddingHorizontal: 14,
  } as ViewStyle,

  InternalCardView: {
    marginTop: 16,
    paddingVertical: 14,
  } as ViewStyle,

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

  SmallCardView: {
    marginBottom: 10,
    height: 66,
    paddingHorizontal: 10,
    paddingVertical: 20,
    marginHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  Row: { flexDirection: 'row' },

  ButtonTextContainer: {
    marginLeft: 10,
  },

  OtherGreyStaticText: {
    color: colors.palette.grey61,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  OtherGreySubText: {
    color: colors.palette.greyB3,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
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

  FirstColumnCustom: {
    width: '100%',
    marginBottom: 30,
  },

  SecondColumnCustom: {
    width: '100%',
    paddingBottom: 16,
    borderBottomColor: colors.palette.greyF0,
    borderBottomWidth: 1,
  },

  TableTopButtons: {
    paddingTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  Button: {
    flex: 2,
    height: 40,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },

  LeftButton: {
    backgroundColor: colors.palette.green22,
    marginRight: 10,
  },

  RightButton: {
    backgroundColor: colors.palette.blue04,
    marginLeft: 10,
  },

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
  },

  VerifyTextContainer: {
    marginTop: 20,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  VerifyText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  },

  CommissionBalanceButtons: {
    paddingTop: 30,
    paddingBottom: 0,
  },

  AmountText: {
    color: colors.palette.black27,
    fontFamily: fonts.regular,
    fontSize: 16,
    minWidth: 60,
    textAlign: 'right'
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
    marginTop: 10,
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
    width: 92,
    borderRadius: 2,
    borderColor: colors.palette.blue04,
    borderWidth: 1,
  } as ViewStyle,

  AddDefaultMoneyText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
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
    height: 12,
    width: 12,
    borderRadius: 24,
    backgroundColor: colors.palette.blue04,
    marginLeft: 7,
  } as ViewStyle,

  CouponView: {
    flexDirection: 'row',
    height: 35,
    width: 106,
    borderColor: colors.palette.blue04,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  CouponCodeText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  CardContainer: {
    height: 66,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    // borderRadius: 8,
  },

  CardIconOffset: {
    marginLeft: 6,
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
    flex: 1,
    fontFamily: fonts.regular,
    paddingVertical: 0,
    fontSize: 22,
    height: 30,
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
  } as ViewStyle,
})
