import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

const FOOTER_PADDING_BOTTOM = Device.insetBottom || 10
const FOOTER_PADDING_TOP = 10
const FOOTER_HEIGHT = 50
const BREAK_HEIGHT = 36

const EARLY_BIRD_IMAGE_SIZE = 44

export const TOTAL_FOOTER_HEIGHT = FOOTER_HEIGHT + FOOTER_PADDING_BOTTOM + FOOTER_PADDING_TOP

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FooterContainer: {
    borderTopWidth: 0.5,
    borderColor: isDark ? colors.cardViewBackgroundColor : colors.palette.greyDB
  } as ViewStyle,

  Footer: {
    height: TOTAL_FOOTER_HEIGHT,
    paddingBottom: FOOTER_PADDING_BOTTOM,
    paddingTop: FOOTER_PADDING_TOP,
    backgroundColor: colors.cardViewBackgroundColor,
    justifyContent: 'space-between',
    alignItems: 'center',
    alignContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 16
  } as ViewStyle,

  ButtonTriggerTableContainer: {
    backgroundColor: colors.palette.redD5,
    height: FOOTER_HEIGHT,
    flex: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  retryIcon: {
    marginRight: 8
  },

  retryBackgroundContainer: {
    backgroundColor: colors.palette.greyF2
  },

  retryText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.medium,
    color: colors.palette.black212
  },

  ButtonTriggerTableText: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingHorizontal: 0,
    paddingVertical: 0
  } as TextStyle,

  ButtonTriggerMTDText: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingHorizontal: 0,
    paddingVertical: 0
  } as TextStyle,

  ButtonTriggerMTDDisableText: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.greenB5D,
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

  BubbleProtectionContainer: {
    width: FOOTER_HEIGHT,
    height: FOOTER_HEIGHT,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6
    // backgroundColor: colors.palette.blue3B
  } as ViewStyle,

  BubbleProtectionImage: {
    width: EARLY_BIRD_IMAGE_SIZE,
    height: EARLY_BIRD_IMAGE_SIZE
  } as ImageStyle,

  WarningNudge: {
    backgroundColor: colors.palette.white,
    width: '100%',
    paddingHorizontal: 16,
    paddingRight: 20,
    paddingVertical: 12
  } as ViewStyle,

  RestrictionNudge: {
    backgroundColor: colors.palette.white,
    width: '100%',
    paddingHorizontal: 16,
    paddingRight: 20,
    paddingVertical: 12
  } as ViewStyle
})
