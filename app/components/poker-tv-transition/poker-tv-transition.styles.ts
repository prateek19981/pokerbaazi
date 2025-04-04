import { palette } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth
  },
  Lottie: {
    height: Device.screenHeight,
    width: Device.screenWidth,
    backgroundColor: palette.transparent
  }
})
