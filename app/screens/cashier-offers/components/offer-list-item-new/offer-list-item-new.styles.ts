import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CarouselCard: {
    paddingHorizontal: 10,
    paddingTop: 30,
    justifyContent: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: 15,
    marginTop: 8,
    borderRadius: 16,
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
  } as TextStyle,

  PromoCodeWrapper: {
    borderWidth: 1,
    borderStyle: 'dashed',
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: isDark ? colors.palette.grey03 : colors.palette.blueFFF,
    borderColor: isDark ? colors.palette.greyCC : colors.palette.blue67,
    justifyContent: 'center',
    borderRadius: 6,
  } as ViewStyle,

  CodeText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    letterSpacing: 2,
    color: isDark ? colors.palette.white : colors.palette.blue67,
    lineHeight: 20,
  } as TextStyle,

  MinDepositContainer: {
    flexDirection: 'row',
    marginTop: 6,
    marginBottom: 5
  } as ViewStyle,

  PromoInfoTitleText: {
    color: colors.palette.grey7b,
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
    color: colors.inverseBlackWhiteColor,
    fontSize: 13,
    lineHeight: 21,
    fontFamily: fonts.medium,
    marginLeft: 5,
    marginRight: 10,
  } as TextStyle,

  PromoInfoInfoText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  PromoExpiryText: {
    color: colors.palette.redD5,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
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
})
