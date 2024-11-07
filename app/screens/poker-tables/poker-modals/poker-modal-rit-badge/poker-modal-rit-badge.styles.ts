import { Device } from '@utils'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: Device.screenHeight / 3
  } as ViewStyle,

  RitAnimation: {
    width: 71,
    height: 54
  } as ImageStyle
})
