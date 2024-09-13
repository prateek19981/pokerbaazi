import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const IMAGE_RATIO = (1184 / 1440)
export const ARROW_SIZE = 12
export const TOOLTIP_WIDTH = 170
export const TOOLTIP_HEIGHT = 80
export const AVATAR_SIZE = 54

export const ITEM_HEIGHT = 252
const TOURNEY_DETAIL_HEIGHT = 50

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  ScrollableHeaderBackground: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  HeaderImageContainer: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -1
  } as ViewStyle,

  RefreshControlStyle: {
    zIndex: 999
  } as ViewStyle,

  HeadingText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.palette.black00,
    paddingHorizontal: 16,
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingTop: 16
  } as TextStyle,

  CardViewParentContainer: {
    height: ITEM_HEIGHT + 32,
    backgroundColor: colors.cardViewBackgroundColor,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CardViewContainer: {
    width: Math.min(Device.screenWidth - 32, 450),
    height: ITEM_HEIGHT,
    borderRadius: 16,
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.blue2SK,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E
  } as ViewStyle,

  TourneyDetailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    height: TOURNEY_DETAIL_HEIGHT
  } as ViewStyle,

  TourneyName: {
    flex: 1,
    paddingRight: 6,
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  TourneyDate: {
    paddingLeft: 6,
    fontSize: 11,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium
  } as TextStyle,

  BreakLine: {
    borderWidth: 1,
    borderColor: colors.cardViewSeparatorColor
  } as ViewStyle,

  TourneyAmountContainer: {
    flexDirection: 'row',
    marginVertical: 8,
    marginLeft: 10,
    alignItems: 'center'
  } as ViewStyle,

  TotalPrize: {
    height: 26,
    width: 26
  } as ImageStyle,

  TourneyAmount: {
    marginLeft: 10,
    color: colors.inverseBlackWhiteColor,
    fontSize: 18,
    fontFamily: fonts.semibold,
    marginVertical: 6
  } as TextStyle,

  InnerCardContainer: {
    marginBottom: 6,
    paddingHorizontal: 6
  } as ViewStyle,

  InnerCard: {
    width: 94,
    marginHorizontal: 6,
    marginBottom: 8,
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.blue2SK,
    paddingTop: 4,
    borderColor: isDark ? colors.palette.grey1D : colors.palette.greyF2,
    borderWidth: 1,
    borderRadius: 10,
    overflow: 'hidden'
  } as ViewStyle,

  RankContainer: {
    flexDirection: 'row',
    paddingLeft: 5,
    alignItems: 'center'
  } as ViewStyle,

  Rank: {
    fontSize: 12,
    lineHeight: 24,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  RankImage: {
    width: 24,
    height: 24
  },

  DealIcon: {
    width: 16,
    height: 16,
    marginLeft: 4
  },

  DealDoneContainer: {
    alignSelf: 'center',
    marginLeft: 6
  } as ViewStyle,

  PH: {
    paddingHorizontal: 5
  } as ViewStyle,

  UserName: {
    marginTop: 2,
    fontSize: 11,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.grey68
  } as TextStyle,

  Avatar: {
    height: AVATAR_SIZE,
    width: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    margin: 10
  } as ImageStyle,

  InnerCardBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    backgroundColor: colors.palette.blueB3,
    alignContent: 'center'
  } as ViewStyle,

  WinningAmount: {
    fontSize: 12,
    fontFamily: fonts.medium,
    paddingVertical: 4,
    textAlign: 'center'
  } as TextStyle,

  WinningAmountPrize: {
    fontFamily: fonts.semibold
  } as TextStyle,

  FooterContainer: {
    alignItems: 'center',
    padding: 20,
    marginBottom: Device.insetBottom + 80
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row'
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    height: ITEM_HEIGHT,
    paddingHorizontal: 16,
    paddingVertical: 16
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: '100%',
    height: ITEM_HEIGHT - 32,
    borderRadius: 16
  } as ViewStyle,

  ToolTipContainer: {
    position: 'absolute'
  },

  ToolTipContentContainer: {
    borderRadius: 12,
    backgroundColor: colors.tooltipColor,
    zIndex: 99,
    padding: 12,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    paddingTop: ARROW_SIZE
  },

  ToolTipContent: {
    width: '100%',
    alignSelf: 'flex-start'
  },

  ToolTipTextType: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.regular
  },
  ToolTipTextValue: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white
  },

  ToolTipArrow: {
    top: ARROW_SIZE / 2,
    left: 50,
    height: ARROW_SIZE,
    width: ARROW_SIZE,
    backgroundColor: colors.tooltipColor,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    transform: [{ rotate: '45deg' }]
  },

  ToolTipText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  MiddleCard: {
    backgroundColor: colors.cardViewBackgroundColor,
    height: ITEM_HEIGHT - TOURNEY_DETAIL_HEIGHT - 2,
    marginBottom: 1,
    borderRadius: 16
  } as ViewStyle

})
