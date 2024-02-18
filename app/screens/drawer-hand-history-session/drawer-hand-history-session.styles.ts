import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  ActivityIndicator: {
    marginVertical: 20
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

  HeaderContainer: {
    paddingHorizontal: 10,
    paddingTop: 14,
    backgroundColor: isDark ? colors.inverseWhiteBlackColor : colors.palette.blue2SK,
  } as ViewStyle,

  ItemContainer: {
    marginHorizontal: 8,
    marginTop: 14,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderRadius: 16,
    borderCurve: 'continuous',
    overflow: 'hidden',
  } as ViewStyle,

  ItemHeader: {
    flexDirection: 'row',
    minHeight: 35,
    paddingLeft: 11,
    paddingRight: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: isDark ? colors.palette.black27 : colors.palette.greyBEB
  } as ViewStyle,

  ItemHandIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  HeaderLeftText: {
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

  TournamentNameText: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  TimeContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderRightText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    marginLeft: 4
  } as TextStyle,

  ItemLeftText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.gre7A7,
  } as TextStyle,

  HandIdText: {
    fontFamily: fonts.semibold,
  } as TextStyle,

  CopyIcon: {
    marginLeft: 4,
  } as ViewStyle,

  IconWatch: {
    alignSelf: 'center'
  } as ViewStyle,

  ItemRightText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.gre7A7,
    marginLeft: 4
  } as TextStyle,

  ItemBody: {
    paddingVertical: 13,
    paddingHorizontal: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  CardContentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  CardInfoText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.inverseBlackWhiteColor,
    marginHorizontal: 2
  } as TextStyle,

  AmountInfoText: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.palette.green8B,
    marginLeft: 2
  } as TextStyle,

  LossText: {
    color: colors.palette.redE85,
  } as TextStyle,

  BbAmountInfoText: {
    fontFamily: fonts.regular,
    fontSize: 9,
    color: colors.palette.green8B,
  } as TextStyle,

  BbInfoText: {
    fontFamily: fonts.regular,
    fontSize: 9,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  CardInfoDescText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    marginTop: 6,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.gre7A7,
    textAlign: 'center'
  } as TextStyle,

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  Cash: {
    height: 16,
    width: 16
  } as ImageStyle,

  Coin: {
    height: 12,
    width: 12
  } as ImageStyle,

  RightAlign: { alignSelf: 'flex-end' } as ViewStyle,

  IconTextRightMargin: {
    marginRight: 4
  } as ViewStyle,

  OverlappedCard: {
    marginBottom: 12,
    marginTop: 12
  } as ViewStyle,

  Icon: {
    paddingHorizontal: 2
  } as ViewStyle,

  HandPlayButton: {
    height: 24,
    borderRadius: 6,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.blueFD5,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    flexDirection: 'row'
  } as ViewStyle,

  ReplayText: {
    color: colors.palette.white,
    marginLeft: 6,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  EVBadge: {
    borderColor: isDark ? colors.palette.grey16 : colors.palette.orange32,
    borderWidth: 0.3,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.orange04,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6
  } as ViewStyle,

  EVUsed: {
    color: colors.palette.redF27,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12,
    paddingVertical: 2,
    paddingHorizontal: 4
  } as TextStyle,

  ItemFooter: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue2SK,
    height: 40,
    flex: 1,
    flexDirection: 'row',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  } as ViewStyle,

  SplashText: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: colors.palette.yellowED,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderWidth: 0.5,
    borderColor: colors.palette.red895,
    fontFamily: fonts.medium,
    color: colors.palette.brown432,
    fontSize: 11,
  } as TextStyle,

  SplashTextAmount: {
    fontFamily: fonts.bold,
  } as TextStyle,

  VerticalDivider: {
    height: 24,
    width: 1,
    borderRadius: 20,
    backgroundColor: colors.palette.greyE9E,
  } as ViewStyle,

})
