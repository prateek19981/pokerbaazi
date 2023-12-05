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
  CardPhaseStyle: { fontSize: 12, flex: 1, lineHeight: 30 } as TextStyle,
  CardPhaseContainer: { position: 'absolute', top: 47, left: 0, right: 0 } as ViewStyle,
  WinningHandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: WIDTH - 80,
    alignSelf: 'center',
  } as ViewStyle,
  CardGap: { height: 6, width: 6 } as ViewStyle,
  CardHandGroupContainer: { flexDirection: 'row', alignItems: 'center', alignSelf: 'center' } as ViewStyle,
  CardStyle: { height: 47, width: 28, justifyContent: 'center', alignItems: 'center', borderRadius: 2, overflow: 'hidden' } as ViewStyle,
  WonContainer: { alignItems: 'center', marginTop: 20 } as ViewStyle,
  AmountGradient: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 44,
  } as TextStyle,

  ScaleLottie: {
    // backgroundColor:'red',
  } as ViewStyle,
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
    marginBottom: 10,
    marginTop: -100,
  } as ViewStyle,

  EmojiDefaultContainer: {
    top: -40,
    position: 'absolute',
    width: WIDTH - 60,
    aspectRatio: 1,
  } as ImageStyle,

  ContentContainer: { alignItems: 'center' } as ViewStyle,
})
