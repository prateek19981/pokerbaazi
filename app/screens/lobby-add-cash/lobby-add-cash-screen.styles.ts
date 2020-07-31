import { ViewStyle, TextStyle, StyleSheet } from 'react-native'
import { palette } from '../../theme/palette'

export default StyleSheet.create({

  Root: {
    flex: 1,
    backgroundColor: palette.grey_F2,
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
  } as ViewStyle,

  StaticText: {
    color: palette.black_27,
    fontSize: 16,
    lineHeight: 19,
  } as TextStyle,

  BalanceText: {
    color: palette.black_27,
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '600',
  } as TextStyle,

  MainCardView: {
    backgroundColor: palette.white,
    height: 273,
    marginTop: 7,
    paddingHorizontal: 14,
    borderRadius: 10,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 4,
  } as ViewStyle,

  InternalCardView: {
    backgroundColor: palette.white,
    height: 113,
    marginTop: 16,
    borderRadius: 10,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 4,
  } as ViewStyle,

  ArrowContainer: {
    alignItems: 'flex-end',
    flex: 1
  } as ViewStyle,

  Arrow: {
    borderColor: palette.grey_A2,
    borderTopWidth: 0,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    marginRight: 22,
    padding: 5,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }]
  } as ViewStyle,

  SmallCardView: {
    height: 66,
    marginTop: 16,
    backgroundColor: palette.white,
    borderRadius: 10,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 4,
  } as ViewStyle,

  OtherGreyStaticText: {
    color: palette.grey_6FC,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  OtherGreySubText: {
    color: palette.grey_B3,
    fontSize: 10,
    lineHeight: 12,
  } as TextStyle,

  FirstDetailView: {
    marginTop: 14,
    marginRight: 11,
    marginLeft: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 17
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
    color: palette.black_27,
    fontSize: 14,
    lineHeight: 17,
  } as TextStyle,

  GreenText: {
    color: palette.green_22,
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
    backgroundColor: palette.grey_DB,
    height: 1,
    borderRadius: 2,
    marginTop: 10
  } as ViewStyle,

  AddDefaultMoneyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
    height: 32
  } as ViewStyle,

  AddDefaultMoneyView: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 92,
    borderRadius: 2,
    borderColor: palette.blue_04,
    borderWidth: 1
  } as ViewStyle,

  AddDefaultMoneyText: {
    color: palette.blue_04,
    fontSize: 14,
    lineHeight: 17,
  } as TextStyle,

  AddCashText: {
    color: palette.white,
    fontSize: 16,
    lineHeight: 19,
  } as TextStyle,

  AddCashButton: {
    height: 50,
    backgroundColor: palette.green_22,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25
  } as ViewStyle,

  DescriptiveText: {
    color: palette.grey_B3,
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
    marginTop: 18
  } as TextStyle,

  DescriptionCardContainer: {
    marginLeft: 10
  } as ViewStyle,

  DescriptiveRedText: {
    color: palette.red_D5,
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center'
  } as TextStyle,

  CurrencyText: {
    color: palette.blue_04,
    fontSize: 22,
    lineHeight: 27,
    paddingRight: 2,
  } as TextStyle,

  AddCurrencyTextInput: {
    color: palette.blue_04,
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
    backgroundColor: palette.blue_04,
    marginLeft: 7
  } as ViewStyle,

  CouponView: {
    flexDirection: 'row',
    height: 35,
    width: 106,
    borderColor: palette.blue_04,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  CouponCodeText: {
    color: palette.blue_04,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  CardContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
  },

  CardIconOffset: {
    marginLeft: 16,
  },

  Input: {
    flexDirection: 'row',
    marginLeft: 13,
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  TitleStyle: {
    fontSize: 22,
    position: 'absolute',
    alignSelf: 'center',
    left: 0
  } as TextStyle,

  TextInput: {
    flex: 1,
    paddingVertical: 0,
    fontSize: 22,
    height: 30,
    paddingHorizontal: 0,
    color: palette.blue_04,
  } as TextStyle,

  MobilePrefixContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  MobilePrefix: {
    flex: 0.08,
    justifyContent: 'center'
  } as ViewStyle,

  MobilePrefixStaticText: {
    lineHeight: 30,
    color: palette.blue_04,
    fontSize: 22,
  } as TextStyle,

  AnimatedView: {
    flex: 1,
    alignSelf: 'flex-end',
  } as ViewStyle,
})
