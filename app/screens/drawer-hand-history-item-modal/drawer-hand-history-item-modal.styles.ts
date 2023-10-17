import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    flex: 1
  } as ViewStyle,

  OverlapCardStyle: {
    height: 60
  } as ViewStyle,

  ArrowIcon: {
    paddingHorizontal: 2
  } as ViewStyle,

  ItemContainer: {
    paddingTop: 14,
    paddingHorizontal: 8,
    backgroundColor: isDark ? colors.headerColor : colors.cardViewBackgroundColor,
    borderBottomWidth: isDark ? 0 : 1,
    borderBottomColor: colors.palette.greyEDE
  } as ViewStyle,

  ItemHeader: {
    flexDirection: 'row',
    minHeight: 35,
    paddingLeft: 11,
    paddingRight: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: isDark ? colors.palette.grey3E : colors.palette.greyBEB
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

  HeaderRightText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3
  } as TextStyle,

  ItemLeftText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.palette.greyA9A,
  } as TextStyle,

  HandIdText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  ItemRightText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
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
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  BbInfoText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  CardInfoDescText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.greyA9A,
    textAlign: 'center'
  } as TextStyle,

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  IconTextLeftMargin: {
    marginLeft: 4
  } as ViewStyle,

  IconTextRightMargin: {
    marginRight: 4
  } as ViewStyle,

  TimeContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
  } as ViewStyle,

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    width: TAB_INDICATOR_WIDTH,
    marginHorizontal: TAB_INDICATOR_MARGIN,
  },

  TabBarContentContainerStyle: {
    width: TAB_WIDTH,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH,
  },
  HandReplayButton: {
    position: 'absolute',
    width: 48,
    right: 24,
    bottom: 54,
  }
})
