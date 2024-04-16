import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    marginHorizontal: 8,
    marginTop: 14,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    minHeight: 35,
    paddingLeft: 11,
    paddingRight: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: isDark ? colors.palette.black27 : colors.palette.greyBEB
  } as ViewStyle,

  HeaderIconContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  MiniGameTypeTag: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingHorizontal: 13,
    paddingVertical: 1,
    backgroundColor: colors.palette.blue67,
    borderRadius: 2,
    textTransform: 'uppercase'
  } as TextStyle,

  ZoomTag: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingHorizontal: 13,
    paddingVertical: 1,
    backgroundColor: colors.palette.green2D,
    borderRadius: 2,
    textTransform: 'uppercase',
    marginLeft: 4,
  } as TextStyle,

  AofTag: {
    marginLeft: 6,
    width: 55,
    height: 17
  } as ImageStyle,

  TimeIconContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
  } as ViewStyle,

  StartDate: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyB3,
    marginLeft: 4
  } as TextStyle,

  ContentContainer: {
    paddingVertical: 13,
    paddingLeft: 12,
    paddingRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  DataItemContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  DataItemImage: {
    height: 16,
    width: 16,
  } as ViewStyle,

  DataItemValue: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 4,
  } as TextStyle,

  DataItemSubValue: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  DataItemLabel: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.greyA9A,
    marginTop: 5,
    marginLeft: 4,
  } as TextStyle,

  DataItemIcon: {
    paddingHorizontal: 2
  } as ViewStyle,

  SuperHoldemType: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 1,
    borderRadius: 2,
  } as ViewStyle,

  SuperTag: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textTransform: 'uppercase',
  } as TextStyle

})
