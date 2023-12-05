import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const styles = StyleSheet.create({
  CombinedBackground: {
    ...StyleSheet.absoluteFillObject
  },
  RadialContainer: {
    height: HEIGHT,
    width: WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  PokerShuffledAnimationContainer: { flex: 1, backgroundColor: colors.white, justifyContent: "center" } as ViewStyle,
  BackgroundPattern: {
    ...StyleSheet.absoluteFillObject,
    width: WIDTH,
    height: HEIGHT * 6,
    resizeMode: 'repeat',
  } as ImageStyle,

  MaskViewContainer: { flex: 1, height: '100%', flexDirection: 'row' },
})
