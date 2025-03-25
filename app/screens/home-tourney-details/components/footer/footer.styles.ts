import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { createStyleSheet, fonts } from '@theme'

const FOOTER_PADDING_BOTTOM = Device.insetBottom || 10
const FOOTER_PADDING_TOP = 10
const FOOTER_HEIGHT = 50
const BREAK_HEIGHT = 36

const WARNING_NUDGE_HEIGHT = 45
const RESTRICTED_NUDGE_HEIGHT = 60

export const TOTAL_FOOTER_HEIGHT = FOOTER_HEIGHT + FOOTER_PADDING_BOTTOM + FOOTER_PADDING_TOP

export const makeStyles = createStyleSheet((colors, isDark) => ({
  Footer: {
    height: TOTAL_FOOTER_HEIGHT,
    paddingBottom: FOOTER_PADDING_BOTTOM,
    paddingTop: FOOTER_PADDING_TOP,
    backgroundColor: colors.cardViewBackgroundColor,
    justifyContent: 'space-between',
    alignItems: 'center',
    alignContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 32,
    borderTopWidth: 0.5,
    borderColor: isDark ? colors.cardViewBackgroundColor : colors.palette.greyDB
  } as ViewStyle,

  FooterRestricted: {
    height: TOTAL_FOOTER_HEIGHT + RESTRICTED_NUDGE_HEIGHT,
    paddingTop: RESTRICTED_NUDGE_HEIGHT + FOOTER_PADDING_TOP
  },

  FooterWarning: {
    height: TOTAL_FOOTER_HEIGHT + WARNING_NUDGE_HEIGHT,
    paddingTop: WARNING_NUDGE_HEIGHT + FOOTER_PADDING_TOP
  },

  ButtonTriggerTableContainer: {
    backgroundColor: colors.palette.redD5,
    height: 46,
    flex: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  ButtonTriggerTableContainerDisabled: {
    opacity: 0.3
  } as ViewStyle,

  ButtonTriggerTableText: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingHorizontal: 0,
    paddingVertical: 0
  } as TextStyle,

  ButtonTriggerBuyin: {
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  ButtonTriggerBuyinFreeTicket: {
  } as TextStyle,

  ButtonTriggerBuyinStrike: {
    textDecorationLine: 'line-through'
  } as TextStyle,

  BonusNotAllowedText: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 10,
    marginTop: 2,
    paddingStart: 10,
    color: colors.palette.red06
  } as TextStyle,

  BreakContainer: {
    height: BREAK_HEIGHT,
    width: '100%',
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row'
  } as ViewStyle,

  ArrowIcon: {
    marginLeft: 3
  },

  BreakIcon: {
    width: 20,
    height: 20
  } as ImageStyle,

  BreakText: {
    marginLeft: 6,
    marginHorizontal: 6,
    fontSize: 11,
    textAlign: 'left',
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  WarningNudge: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: 0,
    position: 'absolute',
    width: '100%',
    height: WARNING_NUDGE_HEIGHT,
    top: 0,
    left: 32,
    paddingBottom: 0
  } as ViewStyle,

  RestrictionNudge: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: 0,
    position: 'absolute',
    width: '100%',
    height: RESTRICTED_NUDGE_HEIGHT,
    top: 0,
    left: 32,
    paddingBottom: 0
  } as ViewStyle
}))
