import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const GradientColors = ['#00000000', '#000000']

export const styles = StyleSheet.create({
  HeaderBackgroundContainer: {
    position: 'absolute',
    top: 0,
    height: Device.windowWidth,
    width: Device.windowWidth
  },
  BackgroundImage: {
    height: '100%',
    width: '100%'
  },
  GradientContainer: { height: '100%', width: '100%', position: 'absolute' }
})
