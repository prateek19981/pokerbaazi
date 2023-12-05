import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors } from '@theme'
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
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  } as ViewStyle,

  EmojiDefaultContainer: {
    position: 'absolute',
    top: 0,
    aspectRatio: 1,
    height: WIDTH - 100,
  } as ImageStyle,

  DescriptionAbsoluteContainer: { position: 'absolute', alignSelf: 'center' } as ViewStyle,
  DescriptionContainer: {
    height: 120,
    alignItems: 'center',
  } as ViewStyle,

  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
})
