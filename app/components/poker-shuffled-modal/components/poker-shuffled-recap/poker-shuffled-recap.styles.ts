import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'
import { HEIGHT_SCALE, commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const gradientTextColors = [colors.palette.goldCA, colors.palette.goldF2]

const CIRCULAR_BACKGROUND_WIDTH = Math.min((WIDTH - 240), (WIDTH - 240) * HEIGHT_SCALE)
const BIG_POT_WIDTH = CIRCULAR_BACKGROUND_WIDTH * 0.85
const TOURNAMENT_WIDTH = CIRCULAR_BACKGROUND_WIDTH * 0.7

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  LottieContainer: {
    ...StyleSheet.absoluteFillObject,
    // backgroundColor:'red'
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  Lottie: {
    // height: CIRCULAR_BACKGROUND_WIDTH - 30,
    // width: CIRCULAR_BACKGROUND_WIDTH - 30,
  },
  RecapGradientContainer: { marginTop: -10 },
  RecapTitleContainer: { width: WIDTH, alignItems: 'center', marginBottom: 20 },
  RecapTitle: {
    marginTop: Math.min(10, 10 * HEIGHT_SCALE),
    textAlign: 'center',
    fontSize: Math.min(54, 54 * HEIGHT_SCALE),
    lineHeight: Math.min(54, 54 * HEIGHT_SCALE),
    fontFamily: fonts.bold,
    textAlignVertical: 'center',
  },

  RecapTitleMini: {
    textAlignVertical: 'center',
    textAlign: 'center',
    fontSize: Math.min(44, 44 * HEIGHT_SCALE),
    lineHeight: Math.min(44, 44 * HEIGHT_SCALE),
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
  },
  GridItemContainer: { width: WIDTH / 2, minHeight: WIDTH / 2, alignItems: 'center' },

  GridContainer: {
    flexDirection: 'row',
    width: WIDTH,
    flexWrap: 'wrap',
    justifyContent: 'center'
  } as ViewStyle,

  AvatarStyle: {
    width: "50%",
    height: "50%",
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

  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
})
