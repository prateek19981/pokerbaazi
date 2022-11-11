import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle } from 'react-native-fast-image'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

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
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: 15,
    paddingBottom: 20,
    borderRadius: 12,
  } as ViewStyle,

  BonusCardView: {
    paddingHorizontal: 10,
    justifyContent: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: 15,
    paddingBottom: 20,
    marginVertical: 8,
    borderRadius: 12,
  } as ViewStyle,

  ContentText: {
    color: colors.cardViewPrimaryLabelColor,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'justify',
    marginRight: 6,
  },

  FieldLabel: {
    color: colors.cardViewPrimaryLabelColor,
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
    borderColor: isDark ? colors.palette.white : colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  RightComponentText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.white,
  },

  VerifyButton: {
    height: 21,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.customButtonBorderColor,
  },

  VerifyNowText: {
    color: colors.customButtonTextColor,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'justify',
  },

  CardView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: 15,
    borderRadius: 12,
  },

  CardViewCommission: {
    marginTop: 20,
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: 15,
    alignItems: 'center',
    borderRadius: 12,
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
    height: 100,
  } as ViewStyle,

  CancelKYCButton: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    borderWidth: isDark ? 0 : 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelKYCText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue67
  } as TextStyle,

  Absolute: {
    position: 'absolute',
  },
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  CashBalanceTitle: {
    flex: 0.5,
    alignItems: 'flex-start',
  } as ViewStyle,

  OthersTitleWrapper: {
    flex: 0.5,
    alignItems: 'flex-start',
  } as ViewStyle,

  CashBalanceValue: {
    flex: 0.5,
    alignItems: 'flex-end',
  } as ViewStyle,

  SectionHeader: {
    flexDirection: 'row',
    height: 22,
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 15,
  } as ViewStyle,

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
    height: 46,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  LeftButton: {
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.green04,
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
    color: colors.cardViewPrimaryValueColor,
    fontFamily: fonts.regular,
    fontSize: 16,
    minWidth: 60,
    textAlign: 'right'
  } as TextStyle,

  FooterImage: {
    width: 222,
    height: 47,
    alignSelf: 'center',
    marginVertical: 50,
  } as ImageStyle,
})
