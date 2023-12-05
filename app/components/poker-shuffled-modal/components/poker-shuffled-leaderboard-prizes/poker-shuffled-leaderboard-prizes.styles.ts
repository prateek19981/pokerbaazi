import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const gradientTextColors = [colors.palette.goldCA, colors.palette.goldF2]

const CIRCULAR_BACKGROUND_WIDTH = Math.min(121, 121 * HEIGHT_SCALE)
const AVATAR_WIDTH = CIRCULAR_BACKGROUND_WIDTH * 0.5

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  GridItemContainer: { alignItems: 'center', width: WIDTH / 2, marginTop: Math.max(14, 14 * HEIGHT_SCALE) },

  GridContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: colors.palette.green,
    width: WIDTH,
    flexWrap: 'wrap',
  } as ViewStyle,

  AvatarStyle: {
    width: AVATAR_WIDTH,
    aspectRatio: 1,
  },
  AvatarContainer: {
    position: 'absolute',
    width: CIRCULAR_BACKGROUND_WIDTH,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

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
  } as ViewStyle,

  TextStakeGroup: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: Math.min(17, 17 * HEIGHT_SCALE),
    lineHeight: Math.min(17, 17 * HEIGHT_SCALE),
    marginTop: Math.min(10, 10 * HEIGHT_SCALE),
  }as TextStyle,
  TextStake: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: Math.min(13, 13 * HEIGHT_SCALE),
    lineHeight: Math.min(13, 13 * HEIGHT_SCALE),
  }as TextStyle,
  TextPrize: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: Math.min(24, 24 * HEIGHT_SCALE),
    lineHeight: Math.min(24, 24 * HEIGHT_SCALE),
  }as TextStyle,
  ContentContainer: { alignItems: 'center', flex: 1, paddingTop: Math.min(70, 70 * HEIGHT_SCALE) },

})
