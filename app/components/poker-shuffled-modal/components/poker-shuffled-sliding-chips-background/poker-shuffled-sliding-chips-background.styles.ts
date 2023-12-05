import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { commonShuffledStyles } from '../../styles/common-style.styles'
import { colors } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  SlidingContainer: {
    ...StyleSheet.absoluteFillObject,
    height: HEIGHT * 3,
  },
  Container: {
    ...StyleSheet.absoluteFillObject,
    height: HEIGHT,
  },
  BackgroundPattern: {
    width: WIDTH,
    height: HEIGHT,
    resizeMode: 'contain',
  } as ImageStyle,

  Chipleft: {
    position: 'absolute',
    left: -40,
    top: 385,
    height: 100,
    width: 100,
    // backgroundColor: colors.palette.black00,
  } as ViewStyle,
  Chipbottomleft: {
    position: 'absolute',
    left: -40,
    bottom: -40,
    height: 150,
    width: 150,
    // backgroundColor: colors.palette.black00,
  } as ViewStyle,
  Chipright: {
    position: 'absolute',
    right: -30,
    top: 87,
    height: 100,
    width: 100,
    // backgroundColor: colors.palette.black00,
  } as ViewStyle,
})
