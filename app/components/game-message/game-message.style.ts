import { ImageStyle, Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { TIMER_BG_ASPECT_RATIO, TOURNEY_MESSAGE_ICON_BG_ASPECT_RATIO } from '@assets'

export const ContainerColors: string[] = [
  colors.palette.transparent,
  colors.palette.black50,
  colors.palette.blackT90,
  colors.palette.black50,
  colors.palette.transparent
]

export const IndicatorColor = colors.palette.white

const HERO_BG_HEIGHT = 30 * Device.tableScale
const HERO_BG_WIDTH = HERO_BG_HEIGHT * TOURNEY_MESSAGE_ICON_BG_ASPECT_RATIO
const HERO_LOTTIE_SIZE = HERO_BG_HEIGHT * 0.7

const BG_HEIGHT = 58 * Device.tableScale
const BG_WIDTH = BG_HEIGHT * TIMER_BG_ASPECT_RATIO

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    height: '100%'
  } as ViewStyle,

  ContainerGradient: {
    flex: 1,
    minHeight: 50 * Device.tableScale,
    paddingVertical: 10 * Device.tableScale,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ContainerGradientPadding: {
    paddingTop: (6 * Device.tableScale) + HERO_BG_HEIGHT / 2
  } as ViewStyle,

  TitleContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  HitSlop: {
    top: 4 * Device.tableScale,
    bottom: 4 * Device.tableScale,
    left: 4 * Device.tableScale,
    right: 4 * Device.tableScale
  } as Insets,

  MessageContainer: {
    flex: 1,
    marginTop: 6 * Device.tableScale,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  MessageImage: {
    width: 40 * Device.tableScale,
    height: 40 * Device.tableScale
  },

  HeaderImage: {
    width: 12 * Device.tableScale,
    height: 12 * Device.tableScale
  },

  TitleText: {
    fontSize: 11 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB,
    marginHorizontal: 6 * Device.tableScale
  } as TextStyle,

  CrossTouchable: {
    position: 'absolute',
    right: 0,
    top: 0,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CrossIcon: {
    height: 24 * Device.tableScale,
    width: 24 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  MessageText: {
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginHorizontal: 6 * Device.tableScale,
    textAlign: 'center'
  } as TextStyle,

  SubMessageText: {
    marginTop: 6 * Device.tableScale,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB,
    marginHorizontal: 6 * Device.tableScale,
    textAlign: 'center'
  } as TextStyle,

  BreakTimerBackground: {
    width: BG_WIDTH,
    height: BG_HEIGHT,
    marginTop: 12 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ImageStyle,

  DigitContainerStyle: {
    width: 20 * Device.tableScale,
    borderRadius: 0
  } as ViewStyle,

  DigitTextStyle: {
    fontSize: 30 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  ColonContainer: {
    marginHorizontal: 2 * Device.tableScale
  } as ViewStyle,

  ColonText: {
    fontSize: 26 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  HeroContainer: {
    position: 'absolute',
    top: -(HERO_BG_HEIGHT / 2) + (0.2 * Device.tableScale),
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeroContainerBG: {
    width: HERO_BG_WIDTH,
    height: HERO_BG_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  HeroImage: {
    width: HERO_LOTTIE_SIZE,
    height: HERO_LOTTIE_SIZE
  } as ImageStyle,

  HeroLottie: {
    width: HERO_LOTTIE_SIZE,
    height: HERO_LOTTIE_SIZE
  } as ViewStyle
})
