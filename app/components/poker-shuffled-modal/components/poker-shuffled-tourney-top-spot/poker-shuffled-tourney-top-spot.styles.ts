import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { commonShuffledStyles } from '../../styles'
import { colors } from '@theme'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const gradientColors = [colors.palette.orangeAB4, colors.palette.orangeFF7]

export const styles = StyleSheet.create({
  ...commonShuffledStyles,
  ContentContainer: { justifyContent: 'center', alignItems: 'center' } as ViewStyle,
  LottieContainer: {
    width: 180,
    height: 213,
  },
  LottieContainerBronze: {
    width: 180,
    height: 213,
    position: "absolute",
    right: -90,
    top: 20,
    transform: [{ scale: 0.9 }]
  },
  LottieContainerSilver: {
    width: 180,
    height: 213,
    position: "absolute",
    left: -90,
    top: 20,
    transform: [{ scale: 0.9 }]
  },
  LottieContainerGold: {
    width: 180,
    height: 213,
    position: "absolute"
  },
})
