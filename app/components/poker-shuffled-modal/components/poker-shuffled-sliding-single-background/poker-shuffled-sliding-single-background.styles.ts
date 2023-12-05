import { ImageStyle, StyleSheet, } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { colors } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const styles = StyleSheet.create({
  Container: {
    ...StyleSheet.absoluteFillObject,
    height: HEIGHT * 3,
    opacity: 0.7
  },

  BackgroundPattern: {
    width: WIDTH,
    height: HEIGHT,
    resizeMode: 'contain',
  } as ImageStyle,
})
