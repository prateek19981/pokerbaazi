import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'
import { commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
const PODIUM_BACKGROUND_WIDTH = WIDTH - 33
export const gradientTextColors = [colors.palette.goldCA, colors.palette.goldF2]

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  AmountGradient: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 60,
  } as TextStyle,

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
    marginBottom: 32,
  } as ViewStyle,

  EmojiDefaultContainer: {
    top: 30,
    position: 'absolute',
    width: WIDTH - 30,
    aspectRatio: 1,
  } as ImageStyle,

  ContentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  DescriptionContainer: {
    height: 60,
  } as ViewStyle,
  TextContainer: { width: '100%' } as ViewStyle,
})
