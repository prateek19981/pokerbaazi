import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const styles = StyleSheet.create({
  Container: { ...StyleSheet.absoluteFillObject },
  HalfContainer: { flex: 1, opacity: 0.7, width: '100%' },
  BackgroundPatternTop: {
    position: 'absolute',
    top: 0,
    height: HEIGHT / 2,
    width: WIDTH,
    resizeMode: 'stretch',
    transform: [{ translateY: -100 }]
  } as ImageStyle,
  BackgroundPatternBottom: {
    position: 'absolute',
    bottom: 0,
    height: HEIGHT / 2,
    width: WIDTH,
    resizeMode: 'stretch',
    transform: [{ translateY: -100 }]
  } as ImageStyle,
})
