import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ContainerMain: {
    flex: 1,
    // backgroundColor: colors.screenBackgroundColorLow,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  CancelKYCButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelKYCText: {
    color: colors.palette.blue67
  } as TextStyle,

  SdkInitiateFailedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SdkInitiateFailedText: {
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: Device.tableTabsTop + 40,
    bottom: 0
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
  } as TextStyle,

  ButtonContainer: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green4E,
    borderRadius: 5,
  } as ViewStyle,

  AddAmountContainer: {
    height: 50,
    backgroundColor: colors.headerColor,
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  MoreOptionContainer: {
    backgroundColor: colors.palette.white,
    paddingRight: 15,
    paddingLeft: 16,
    marginBottom: 15,
  } as ViewStyle,

  MoreOptionWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: isDark ? colors.palette.grey41 : colors.palette.greyEB,
    height: 50
  } as ViewStyle,

  PayMethod: {
    // marginTop: 12,
    marginHorizontal: 15,
    marginBottom: 35
  } as ViewStyle,

  MethodRowWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24
  } as ViewStyle,

  MethodImageWrapper: {
    // flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  CardLogo: {
    height: 20,
    width: 60,
  } as ImageStyle,

  OptionWrapper: {
    minWidth: 52,
  } as ViewStyle,

  UpiLogo: {
    height: 10,
    width: 38
  } as ViewStyle,

  MoreOptionText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.grey67
  } as ViewStyle,

  AddAmountText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.headerTitleColor
  } as TextStyle,

  AddAmountValue: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.regular,
    color: colors.headerTitleColor
  } as TextStyle,

  SectionTitleText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 15,
    marginVertical: 0
  } as TextStyle,

  SaveCardSectionContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    padding: 16,
    borderRadius: 8,
  } as ViewStyle,

  LeftMargin: {
    marginLeft: 14,
  } as ViewStyle,

  ContentContainer: {
    // flexGrow: 1,
  },

  Form: {
    flex: 1,
    marginTop: '1%',
  } as ViewStyle,

  KeyboardView: {
    flex: 1,
  },

  PaytmLogo: {
    height: 15,
    width: 40
  } as ImageStyle,

  RecommendedImageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: '2%'
  } as ViewStyle,

  QuickPayButton: {
    height: 30,
    marginLeft: 14,
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    justifyContent: 'center',
    width: Device.horizontalScale(60),
    borderRadius: 4
  } as ViewStyle,

  QuickPayButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    lineHeight: 20,
  } as TextStyle,

  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1,
    // marginBottom: 18,
  } as ViewStyle,
  InnerContainer: {
    paddingHorizontal: 15,
  } as ViewStyle,
  RowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.headerColor,
    padding: 10,
  } as ViewStyle,
  HeaderText: {
    color: colors.text,
  } as TextStyle,
  CommonText: {
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginHorizontal: 12,
    fontSize: 14,
  } as TextStyle,
  MoneyText: {
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginHorizontal: 12,
    fontSize: 16,
  } as TextStyle,
  CommonTitle: {
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    marginVertical: 24,
    marginBottom: 8,
    fontSize: 14,
  } as TextStyle,
  Border: {
    color: colors.palette.whiteD3, paddingVertical: 5
  } as TextStyle,
  WalletsTitle: {
    fontFamily: fonts.medium,
    color: colors.palette.black212,
    fontSize: 8,
  } as TextStyle,
  Flex: {
    flex: 1,
  },
  RecommendedContainer: {
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.cardViewBackgroundColor,
    marginVertical: 8,
  } as ViewStyle,

  RecommendedItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8
  } as ViewStyle,

  RecommendedIconContainer: {
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    padding: 10,
    borderWidth: 1,
    height: 40,
    width: 42,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  UpiContainer: {
    borderRadius: 10,
    padding: 10,
    backgroundColor: colors.background,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  UpiIconContainer: {
    flex: 1,
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 6,
  } as ViewStyle,

  NetBankingContainer: {
    borderRadius: 8,
    padding: 7,
    paddingBottom: 0,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  NetBankingIconContainer: {
    height: 40,
    width: 40,
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 6,
  } as ViewStyle,

  WalletIconContainer: {
    height: 40,
    width: 40,
    flex: 1,
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  } as ViewStyle,

  BottomSpace: {
    height: 40
  } as ViewStyle
})
