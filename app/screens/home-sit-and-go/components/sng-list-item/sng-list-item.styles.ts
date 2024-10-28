import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const SNG_LIST_ITEM_TOP_HEIGHT = 90
const SNG_LIST_ITEM_FOOTER_HEIGHT = 36
export const SNG_LIST_ITEM_HEIGHT = SNG_LIST_ITEM_TOP_HEIGHT + SNG_LIST_ITEM_FOOTER_HEIGHT

export const ARROW_SIZE = 12
const TOOLTIP_WIDTH = 210
const TOOLTIP_HEIGHT = 60

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    marginHorizontal: 16,
    marginVertical: 10,
    height: SNG_LIST_ITEM_HEIGHT,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderRadius: 16,
    borderCurve: 'continuous'
  } as ViewStyle,

  GameTypeBadge: {
    position: 'absolute',
    top: -10,
    left: 20,
    zIndex: 9,
    backgroundColor: colors.palette.redA80,
    height: 20,
    width: 64,
    justifyContent: 'center',
    borderRadius: 2,
    borderCurve: 'continuous'
  } as ViewStyle,

  GameTypeBadgeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.medium
  } as TextStyle,

  UserInfoContainer: {
    height: SNG_LIST_ITEM_TOP_HEIGHT,
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingTop: 12,
    borderRadius: 8,
    borderCurve: 'continuous'
  } as ViewStyle,

  CenterSpacedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  EntryTitle: {
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey79,
    fontSize: 12,
    fontFamily: fonts.medium,
    maxWidth: Device.screenWidth - 100
  } as TextStyle,

  EntryTitleTicket: {
    color: colors.palette.green04,
    textDecorationLine: 'line-through'
  } as TextStyle,

  TopMargin: {
    marginTop: 6
  } as ViewStyle,

  IconRowWrapper: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  IconRowWrapperBuyIn: {
    backgroundColor: colors.palette.green04,
    borderRadius: 4,
    borderCurve: 'continuous',
    width: 70,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ContentIcon: {
    opacity: 0.9,
    width: 20,
    height: 20
  } as ImageStyle,

  CenterRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ContentValue: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    color: colors.inverseBlackWhiteColor,
    marginTop: -2,
    marginLeft: 3
  } as TextStyle,

  TicketAlignment: {
    marginTop: -3,
    marginLeft: 5,
    marginRight: 5
  } as ImageStyle,

  BuyInTicketValue: {
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.blackF3F,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginLeft: 3
  } as TextStyle,

  BuyInValue: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 14,
    marginLeft: 3
  } as TextStyle,

  SpotsText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.red104
  } as TextStyle,

  SpotsTextDivider: {
    width: 1,
    height: '100%',
    marginHorizontal: 6,
    backgroundColor: isDark ? colors.inverseBlackWhiteColor : colors.palette.greyC9
  } as ViewStyle,

  TotalSpotsText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey79
  } as TextStyle,

  Footer: {
    backgroundColor: isDark ? colors.palette.black2EE6 : colors.palette.greyEDF,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    height: SNG_LIST_ITEM_FOOTER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FooterInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 1,
    height: '100%',
    paddingLeft: 16
  } as ViewStyle,

  FooterDividerContainer: {
    width: 1,
    backgroundColor: isDark ? colors.inverseBlackWhiteColor : colors.palette.greyDC,
    height: '70%'
  } as ViewStyle,

  SeatsProgressContainer: {
    paddingHorizontal: 16,
    width: '55%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TouchableLeftContainer: {
    flexDirection: 'row',
    height: '100%'
  } as ViewStyle,

  SeatProgressTextContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-end'
  } as ViewStyle,

  SeatsProgressOuter: {
    marginTop: 4,
    height: 3,
    borderRadius: 100,
    backgroundColor: colors.palette.redCDD,
    width: '100%'
  } as ViewStyle,

  SeatsProgressInner: {
    height: '100%',
    flexDirection: 'row',
    width: '100%'
  } as ViewStyle,

  FirstPrizeIconContainer: {
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  PlayerIcon: {
    width: 16,
    height: 16,
    marginRight: 4
  } as ImageStyle,

  FooterValueText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey384
  } as TextStyle,

  SpeedIconContainer: {
    flexDirection: 'row',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8
  } as ViewStyle,

  SpeedIcon: {
    width: 16,
    height: 16,
    marginRight: -2
  } as ImageStyle,

  LessSpeedIcon: {
    opacity: 0.3
  } as ImageStyle,

  RegistrationTextContainer: {
    position: 'absolute',
    top: -10,
    left: 96,
    zIndex: 9,
    borderRadius: 2,
    borderCurve: 'continuous',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 20,
    paddingHorizontal: 10
  } as ViewStyle,

  RegistrationText: {
    textAlign: 'center',
    fontSize: 11,
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  // Tool tip
  ToolTipContainer: {
    position: 'absolute'
  } as ViewStyle,

  ToolTipContentContainer: {
    height: TOOLTIP_HEIGHT,
    width: TOOLTIP_WIDTH,
    left: 0,
    borderRadius: 12,
    backgroundColor: colors.tooltipColor,
    zIndex: 99,
    padding: 12,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    paddingTop: ARROW_SIZE
  } as ViewStyle,

  ToolTipContent: {
    width: '100%',
    alignSelf: 'flex-start'
  },

  ToolTipArrow: {
    top: ARROW_SIZE / 2,
    left: 22,
    height: ARROW_SIZE,
    width: ARROW_SIZE,
    backgroundColor: colors.tooltipColor,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    transform: [{ rotate: '45deg' }]
  },

  DealBadgeTooltipText: {
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'left',
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle
})
