import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
const CIRCULAR_BACKGROUND_WIDTH = WIDTH - 50
const LOTTIE_WIDTH = CIRCULAR_BACKGROUND_WIDTH - 100

export const styles = StyleSheet.create({
  ...commonShuffledStyles,

  DescriptionContainer: {
    height: 120,
    width: WIDTH
  } as ViewStyle,

  LineContainer: {
    alignItems: 'center'
  },

  AboveLineText: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: Math.min(22, 22 * HEIGHT_SCALE),
  } as TextStyle,

  BadgeStyle: {
    height: 279,
    width: 252,
  } as ImageStyle,

  RotatingImageBackground: {
    position: 'absolute',
    width: CIRCULAR_BACKGROUND_WIDTH,
    aspectRatio: 1,
  } as ImageStyle,

  BadgeWithRotatingBackground: {
    width: CIRCULAR_BACKGROUND_WIDTH,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Math.min(32, 32 * HEIGHT_SCALE),
  } as ViewStyle,

  BadgeContainer: {
    position: 'absolute',
    aspectRatio: 1,
    borderRadius: 100,
    width: LOTTIE_WIDTH,
  } as ImageStyle,

  ContentContainer: { alignItems: 'center', flex: 1, paddingTop: Math.min(100, HEIGHT_SCALE * 100) } as ViewStyle,

  CombinedBackground: {
    ...StyleSheet.absoluteFillObject,
  },
})
