import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'
import { colors, fonts } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

const CIRCULAR_BACKGROUND_WIDTH = WIDTH - 50
const AVATAR_WIDTH = WIDTH - 150

export const gradientTextColors = [colors.palette.purple, colors.palette.purpleFF]

export const styles = StyleSheet.create({
  ...commonShuffledStyles,

  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,

  RotatingImageBackground: {
    position: 'absolute',
    width: CIRCULAR_BACKGROUND_WIDTH,
    aspectRatio: 1,
  } as ImageStyle,

  AvatarContainerWithBackground: {
    width: CIRCULAR_BACKGROUND_WIDTH,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  } as ViewStyle,

  AvatarContainer: {
    position: 'absolute',
    width: AVATAR_WIDTH,
    aspectRatio: 1,
    borderRadius: 100,
    // backgroundColor: colors.palette.black,
  } as ImageStyle,

  MaskViewContainer: { flex: 1, height: '100%', flexDirection: 'row' },

  TextBlackMedium20: {
    textAlign: 'center',
    fontFamily: fonts.semibold,
    color: colors.palette.black00,
    fontSize: Math.min(20, 20 * HEIGHT_SCALE),
  } as TextStyle,

  TextBlackRegular17: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: Math.min(17, 17 * HEIGHT_SCALE),
    lineHeight: Math.min(17, 17 * HEIGHT_SCALE),

  } as TextStyle,
  GradientBold54: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: Math.min(54, 54 * HEIGHT_SCALE),
    lineHeight: Math.min(64, 64 * HEIGHT_SCALE),
  } as TextStyle,
  MiddleTextMargin: {
    marginTop: Math.min(10, 10 * HEIGHT_SCALE),
  },
})
