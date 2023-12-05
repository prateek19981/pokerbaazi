import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const gradientTextColors = [colors.palette.goldCA, colors.palette.goldF2]

const CIRCULAR_BACKGROUND_WIDTH = WIDTH - 270
const AVATAR_WIDTH = CIRCULAR_BACKGROUND_WIDTH * 0.6
const BIG_POT_WIDTH = CIRCULAR_BACKGROUND_WIDTH * 0.85
const TOURNAMENT_WIDTH = CIRCULAR_BACKGROUND_WIDTH * 0.7

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  Lottie: {
    width: CIRCULAR_BACKGROUND_WIDTH - 30,
    height: CIRCULAR_BACKGROUND_WIDTH - 30,
    transform: [{ scale: 1.1 }]
  },
  RecapGradientContainer: { marginTop: -10 },
  RecapTitleContainer: {
    width: WIDTH,
    marginBottom: 20,
    alignItems: 'center',
  },
  RecapTitle: {
    // marginBottom: -10,

    textAlign: 'center',
    fontSize: 23,
    // lineHeight: 23,
    fontFamily: fonts.bold,
    textAlignVertical: 'center',
  },

  RecapTitleMini: {
    textAlignVertical: 'center',
    textAlign: 'center',
    fontSize: 44,
    lineHeight: 44,
    fontFamily: fonts.bold,
  },

  SuitsGroup: { width: 50, height: 12 },
  LineGroupContainer: { flexDirection: 'row', alignItems: 'center', width: 223 },
  Line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.palette.orangeE5,
  },

  DescriptionWidth: {
    marginTop: 7,
    width: WIDTH / 2,
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: Math.min(17, 17 * HEIGHT_SCALE),
    lineHeight: Math.min(17, 17 * HEIGHT_SCALE),

  } as TextStyle,

  SubDescriptionWidth: {
    color: colors.palette.orangeE5,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: Math.min(14, 14 * HEIGHT_SCALE),
    lineHeight: Math.min(14, 14 * HEIGHT_SCALE),
    width: WIDTH / 2,
  } as TextStyle,
  GridItemContainer: { width: WIDTH / 2, paddingTop: 7, alignItems: 'center' },

  GridContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    // backgroundColor: "red",
    width: WIDTH,
    flexWrap: 'wrap',
  } as ViewStyle,

  AvatarStyle: {
    width: AVATAR_WIDTH,
    aspectRatio: 1,
  },

  TournamentStyle: {
    width: TOURNAMENT_WIDTH,
    aspectRatio: 1.3,
  },

  BigPotStyle: {
    width: BIG_POT_WIDTH,
    aspectRatio: 1.3,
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

  ContentContainer: { justifyContent: 'center', alignItems: 'center', marginTop: -30 } as ViewStyle,
})
