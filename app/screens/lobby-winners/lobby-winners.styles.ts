import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  // TODO: Add padding bottom later when NPS is removed
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    // paddingBottom: Device.isAndroid ? Device.tabBarHeight : Device.tabBarHeight + 15
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  HeaderContainerFree: {
    backgroundColor: isDark ? colors.headerColor : colors.palette.white,
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row',
  } as ViewStyle,

  FF: {
    flex: 1
  } as ViewStyle,

  HeadingText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    marginTop: 16,
    marginLeft: 21,
    lineHeight: 20,
    marginBottom: 10,
    color: colors.screenHeadingTextColor
  } as TextStyle,

  CardViewContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 16,
  } as ViewStyle,

  Margin: {
    margin: 15,
  } as ViewStyle,

  InnerCardContainer: {
    // backgroundColor: 'red',
    // flexDirection: 'row',
    marginVertical: 6,
    paddingHorizontal: 6,
  } as ViewStyle,

  InnerCard: {
    width: 90,
    margin: 6,
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.blue2SK,
    paddingTop: 4,
    borderColor: isDark ? colors.palette.grey1D : colors.palette.greyF2,
    borderWidth: 1,
    borderRadius: 10,
  } as ViewStyle,

  TourneyAmount: {
    marginLeft: 10,
    color: colors.inverseBlackWhiteColor,
    fontSize: 18,
    lineHeight: 20,
    fontFamily: fonts.regular
  } as TextStyle,

  TourneyAmountContainer: {
    flexDirection: 'row',
    marginTop: 8,
    marginLeft: 10,
    alignItems: 'center'
  } as ViewStyle,

  TotalPrize: {
    height: 16,
    width: 16,
  } as ImageStyle,

  TourneyName: {
    flex: 1,
    paddingRight: 8,
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  TourneyDate: {
    // flex:1,
    paddingLeft: 8,
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
  } as TextStyle,

  TourneyDetailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 13
  } as ViewStyle,

  BreakLine: {
    borderWidth: 1,
    borderColor: colors.cardViewSeparatorColor
  } as ViewStyle,

  Rank: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  UserName: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.grey68,
  } as TextStyle,

  Avatar: {
    height: 60,
    width: 60,
    borderRadius: 150 / 2,
    // overflow: 'hidden',
    // backgroundColor: colors.palette.grey99,
    margin: 10,
  } as ImageStyle,

  PH: {
    paddingHorizontal: 5
  } as ViewStyle,

  InnerCardBottom: {
    borderBottomEndRadius: 4,
    borderBottomStartRadius: 4,
    backgroundColor: colors.palette.blueB3,
    alignContent: 'center',
  } as ViewStyle,

  WinningAmount: {
    // borderRadius: 10,
    fontSize: 12,
    fontFamily: fonts.regular,
    paddingHorizontal: 0,
    paddingVertical: 4,
    textAlign: 'center',
  } as TextStyle,

  FooterLoader: {
    marginTop: 20,
    alignItems: 'center'
  } as ViewStyle,

  RankContainer: {
    flexDirection: 'row',
    paddingLeft: 5,
    alignItems: 'center'
  } as ViewStyle,

  TooltipContainer: {
    alignItems: 'center',
    marginLeft: -5,
    borderRadius: 6,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4.5,
    zIndex: 1,
    padding: 5
  } as ViewStyle,

  TooltipText: {
    fontSize: 10,
    textAlign: 'center',
    fontFamily: fonts.regular,
    lineHeight: 15,
    color: colors.toolTipTextColor,
  } as TextStyle,

  DealDoneContainer: {
    alignSelf: 'center',
    marginLeft: 6
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    marginHorizontal: 20,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: '100%',
    height: 242,
    borderRadius: 16,
    marginVertical: 16,
  } as ViewStyle,

})
