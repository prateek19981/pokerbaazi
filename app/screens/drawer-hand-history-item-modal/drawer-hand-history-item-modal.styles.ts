import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const styles = StyleSheet.create({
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
    backgroundColor: colors.cardViewBackgroundColor,
    borderBottomWidth: 1,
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
    borderColor: colors.palette.greyBEB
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
    color: colors.palette.greyA9A
  } as TextStyle,

  HandIdText: {
    fontSize: 10,
    lineHeight: 15,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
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
    flex: 1
  } as ViewStyle,

  TextInfoWrapper: {
    // flex: 1
  } as TextStyle,

  CardInfoText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 23,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  BbInfoText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor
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
    alignSelf: 'center'
  } as ViewStyle,

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    width: TAB_INDICATOR_WIDTH,
    marginHorizontal: TAB_INDICATOR_MARGIN
  },

  TabBarContentContainerStyle: {
    width: TAB_WIDTH
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH
  },
  HandReplayButton: {
    position: 'absolute',
    right: 24,
    bottom: 54
  },
  ReplayerButtonContainer: {
    position: 'absolute',
    bottom: Device.insetBottom + 24,
    right: 16,
    shadowColor: colors.palette.black10,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 4
  } as ViewStyle,

  Button: {
    paddingVertical: 5,
    paddingHorizontal: 16,
    borderRadius: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Title: {
    fontFamily: fonts.semibold,
    lineHeight: 20,
    color: colors.palette.white,
    marginLeft: 8,
    fontSize: 14
  } as TextStyle
})
