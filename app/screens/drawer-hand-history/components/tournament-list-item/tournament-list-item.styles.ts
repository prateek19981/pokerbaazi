import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FullFlex: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  ActivityIndicator: {
    marginVertical: 20
  } as ViewStyle,

  ItemContainer: {
    marginHorizontal: 15,
    marginTop: 14
  } as ViewStyle,

  FlatListContainer: {
    paddingBottom: 20
  } as ViewStyle,

  AbsoluteCenter: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2
  } as ViewStyle,

  ItemHeader: {
    flexDirection: 'row',
    paddingLeft: 11,
    paddingRight: 8,
    paddingVertical: 10,
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: isDark ? colors.palette.black27 : colors.palette.greyBEB
  } as ViewStyle,

  TimeContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
  } as ViewStyle,

  HeaderLeftText: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    flex: 1
  } as TextStyle,

  HeaderRightText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyB3,
    marginLeft: 4
  } as TextStyle,

  ItemBody: {
    paddingVertical: 13,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  CardContentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  TextInfoWrapper: {
    // flex: 1
  } as TextStyle,

  CardInfoText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 23,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  CardInfoDescText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.greyA9A
  } as TextStyle,

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  CashImage: {
    height: 16,
    width: 16,
  } as ViewStyle,

  IconTextLeftMargin: {
    marginLeft: 4
  } as ViewStyle,

  IconTextRightMargin: {
    marginRight: 4
  } as ViewStyle,

  Icon: {
    paddingHorizontal: 2
  } as ViewStyle
})
