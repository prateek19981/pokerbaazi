import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FullFlex: {
    flex: 1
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
    minHeight: 35,
    paddingLeft: 11,
    paddingRight: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.palette.greyBEB
  } as ViewStyle,

  HeaderIconView: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' } as ViewStyle,

  TimeContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
  } as ViewStyle,

  HeaderLeftText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingHorizontal: 13,
    paddingVertical: 1,
    backgroundColor: colors.palette.blue67,
    borderRadius: 2
  } as TextStyle,

  ZoomImage: { marginLeft: 6, width: 89, height: 16 } as ImageStyle,

  HeaderRightText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
    marginLeft: 4
  } as TextStyle,

  ItemBody: {
    paddingVertical: 13,
    paddingHorizontal: 15,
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
    color: colors.palette.black933,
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

  CoinImage: {
    height: 16,
    width: 16,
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
  } as ViewStyle
})
