import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'

export const HEIGHT_SCALE = Device.screenHeight / 812
export const WIDTH_SCALE = Device.screenWidth / 376

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const commonShuffledStyles = StyleSheet.create({
  Width: {
    width: WIDTH
  } as ViewStyle,

  WelcomePokerbaazi: {
    color: colors.palette.white,
    textAlign: 'right',
    fontSize: Math.min(29 * HEIGHT_SCALE, 29),
    lineHeight: Math.min(29 * HEIGHT_SCALE, 29),
    fontFamily: fonts.bold,
  } as TextStyle,
  WelcomeShuffled: {
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: Math.min(42 * HEIGHT_SCALE, 42),
    lineHeight: Math.min(42 * HEIGHT_SCALE, 42),
    fontFamily: fonts.bold,
  } as TextStyle,

  NpsUsernameGradient: {
    textAlign: 'center',
    fontSize: 23,
    fontFamily: fonts.bold,
  } as TextStyle,
  State: {
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 23,
  } as TextStyle,

  DescriptionTourneyDark: {
    color: colors.palette.black00,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 22,
  } as TextStyle,
  DescriptionTourneyWhite: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 22,
  } as TextStyle,
  DescriptionTourneyGradient: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 50,
    lineHeight: 58
  } as TextStyle,

  IntroOrange: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 23,
  } as TextStyle,
  IntroWhite: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 23,
  } as TextStyle,

  DescriptionWhiteSmallRegular: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: Math.min(19 * HEIGHT_SCALE, 19),
  } as TextStyle,
  DescriptionWhiteSmall: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: Math.min(18, 18 * HEIGHT_SCALE),
  } as TextStyle,
  DescriptionWhite: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: Math.min(22 * HEIGHT_SCALE, 22),
  } as TextStyle,
  DescriptionWhiteBig: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 27,
  } as TextStyle,

  DescriptionBlue: {
    color: colors.palette.blue02,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 22,
  } as TextStyle,
  DescriptionChalk: {
    color: colors.palette.chalk,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 22,
  } as TextStyle,
  DescriptionOrange: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: Math.min(22, 22 * HEIGHT_SCALE),
  } as TextStyle,
  DescriptionOrangeBoldBig: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 30 * HEIGHT_SCALE,
  } as TextStyle,

  BadgeTitle: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: Math.min(43, 43 * HEIGHT_SCALE),
    lineHeight: Math.min(50, 50 * HEIGHT_SCALE),
  } as TextStyle,

  BadgeTitleSmall: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: Math.min(40, 40 * HEIGHT_SCALE),
    lineHeight: Math.min(45, 45 * HEIGHT_SCALE),
  } as TextStyle,

  AbsoluteCenter: {
    position: 'absolute',
    alignSelf: 'center',
  } as ViewStyle,

  AbsoluteFill: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  ScreenWidth: { width: WIDTH } as ViewStyle,
  FlexGap: { flex: 1 } as ViewStyle,
  FlexRowCenter: { flexDirection: 'row', alignItems: 'center' } as ViewStyle,
  FlexRowEndSelf: { flexDirection: 'row', alignSelf: 'flex-end' } as ViewStyle,
  FlexStartSelf: { flexDirection: 'row', alignSelf: 'flex-start' } as ViewStyle,
  FlexRowCenterSelf: { flexDirection: 'row', alignSelf: 'center' } as ViewStyle,
  // every frame base containerstyle
  LineContainerFlexStart: { alignSelf: 'flex-start', paddingHorizontal: 31 } as ViewStyle,
  PokerShuffledAnimationContainer: { flex: 1, backgroundColor: colors.white, justifyContent: 'center' } as ViewStyle,
})
