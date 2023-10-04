import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColorAlternate,
    borderBottomWidth: 1,
  } as ViewStyle,

  Wrapper: {
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
  } as ViewStyle,

  TopContainer: {
    // backgroundColor: colors.palette.blue04,
    // paddingVertical: 20,
    justifyContent: 'center',
  } as ViewStyle,

  InputCardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    padding: 0,
    marginHorizontal: 20,
    marginVertical: 10,
    alignItems: 'center',
    paddingHorizontal: 8,
    borderRadius: 10,
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: isDark ? colors.palette.black212 : colors.palette.greyE9E
  } as ViewStyle,

  InputContainer: {
    flex: 1,
  } as ViewStyle,

  Input: {
    color: colors.palette.grey909
  } as ViewStyle,

  InitialLayout: {
    width,
    height: 43,
  },

  IndicatorStyle: {
    height: 3,
    width: 107,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (width / 2 - 107) / 2,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    lineHeight: 17,
    justifyContent: 'center',
    alignItems: 'center',
  } as TextStyle,

  ForgotPasswordView: {
    justifyContent: 'center',
  } as ViewStyle,

  CouponInputText: {
    borderRadius: 4,
    backgroundColor: colors.palette.white,
    padding: 5,
    width: 80,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,

  ApplyText: {
    right: 17,
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,

  ApplyTextEnabled: {
    color: isDark ? colors.palette.white : colors.palette.black212
  },

  TabsContainer: {
    height: 43,
    flexGrow: 1,
  } as ViewStyle,

  TabsShadowContainer: {
    backgroundColor: colors.palette.white,
    height: 43,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 20,
  } as ViewStyle,

  CarouselCard: {
    paddingHorizontal: 10,
    paddingTop: 30,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    marginHorizontal: 15,
    marginTop: 8,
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

  ApplyButtonWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 5
  } as ViewStyle,

  ApplyButton: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    width: 80,
    height: 30,
    flexDirection: 'row',
  } as ViewStyle,

  AppliedButton: {
    backgroundColor: colors.palette.greyA2,
  },

  ApplyButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20,
    marginHorizontal: 4,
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
    fontSize: 13,
    lineHeight: 21,
    fontFamily: fonts.medium,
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
})
