import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { CustomImageStyle } from '@components'
import { ImageStyle } from 'app/components/custom-fast-image'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  OtherBalanceCardView: {
    paddingHorizontal: 10,
    justifyContent: 'center',
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blueD6,
    marginHorizontal: 15,
    borderRadius: 12,
    marginTop: 2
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

  FieldLabel: {
    color: colors.cardViewPrimaryLabelColor,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign: 'justify',
    marginRight: 6,
    maxWidth: Device.isSmallScreen ? Device.horizontalScale(80) : 150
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
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blueD6,
    borderRadius: 16,
    // height: 165,
    marginHorizontal: 16,
    marginTop: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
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

  InfoIcon: {
    width: 14,
    height: 14,
    marginRight: 11,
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

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  SectionHeader: {
    flexDirection: 'row',
    height: 22,
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 15,
  } as ViewStyle,

  TableTopButtons: {
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 16
  },

  Button: {
    flex: 2,
    height: 46,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  },

  LeftButton: {
    backgroundColor: colors.palette.green04,
    marginRight: 10,
  },

  RightButton: {
    backgroundColor: colors.palette.lightblue,
    marginLeft: 10,
  },

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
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
  } as CustomImageStyle,

  BgImage: {
    width: 188,
    height: 165,
  } as ImageStyle,

  ImageContainer: {
    position: 'relative',
    top: -20,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start'
  } as ViewStyle,

  BlueBox: {
    backgroundColor: isDark ? colors.palette.black212 : colors.palette.blueB2,
    borderRadius: 4,
    marginRight: 22,
    paddingLeft: 16,
    paddingTop: 4,
    width: 108,
    marginBottom: 7
  } as ViewStyle,

  Amount: {
    color: colors.customButtonTextColor,
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  Description: {
    color: colors.palette.lightblue,
    fontFamily: fonts.regular,
    fontSize: 10,
    paddingBottom: 8
  } as TextStyle,

  RightFlex: {
    justifyContent: 'space-between',
    marginVertical: 10
  } as ViewStyle,

  TotalBalance: {
    color: colors.headerTitleColor,
    fontFamily: fonts.semibold,
    fontSize: 28,
    lineHeight: 34
  } as TextStyle,

  TotalBalanceDesc: {
    color: colors.headerTitleColor,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 22
  } as TextStyle,

  BalanceContainer: {
    marginTop: 35,
    marginLeft: 25
  } as ViewStyle,

  Transactions: {
    color: colors.headerTitleColor,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14
  } as TextStyle,

  TransactionContainer: {
    marginLeft: 25,
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  Icon: {
    marginRight: 8
  },

  BorderTop: {
    borderColor: colors.palette.black267,
    borderTopWidth: 0.5
  }
})
