import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
const PODIUM_BACKGROUND_WIDTH = WIDTH - 33
export const gradientTextColors = [colors.palette.goldCA, colors.palette.goldF2]

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  PodiumImageBackground: {
    position: 'absolute',
    width: PODIUM_BACKGROUND_WIDTH,
    bottom: 0,
    height: 0.3 * PODIUM_BACKGROUND_WIDTH,
  } as ImageStyle,

  EmojiWithPodiumBackground: {
    width: PODIUM_BACKGROUND_WIDTH,
    marginTop: -60,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Math.min(20, 20 * HEIGHT_SCALE),
  } as ViewStyle,

  EmojiDefaultContainer: {
    position: 'absolute',
    aspectRatio: 1,
    height: WIDTH - 100,
    // backgroundColor: colors.palette.black00,
  } as ImageStyle,

  DescriptionContainer: {
    height: 30,
    alignItems: 'center',
  } as ViewStyle,
  TextWhite: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 22,
  } as TextStyle,
  TextBlueBoldBig: {
    color: colors.palette.blueLight,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 50,
  } as TextStyle,
  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
})
