import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors, fonts } from '@theme'
import { commonShuffledStyles } from '../../styles'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const gradientTextColors = [colors.palette.goldCA, colors.palette.goldF2]

const CIRCULAR_BACKGROUND_WIDTH = WIDTH - 109 - 133
const AVATAR_WIDTH = CIRCULAR_BACKGROUND_WIDTH * 0.6
const BIG_POT_WIDTH = CIRCULAR_BACKGROUND_WIDTH * 0.85
const TOURNAMENT_WIDTH = CIRCULAR_BACKGROUND_WIDTH * 0.7

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  DescriptionContainer: {
    height: 60,
  } as ViewStyle,
  RecapTitleContainer: { width: WIDTH, alignItems: 'center' },
  RecapTitle: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 50,
    lineHeight: 50,
    fontFamily: fonts.bold,
    textAlignVertical: 'center',
  },

  SuitsGroup: { width: 50, height: 12 },
  LineGroupContainer: { flexDirection: 'row', alignItems: 'center', width: 223 },
  Line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.palette.orangeE5,
  },

  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
})
