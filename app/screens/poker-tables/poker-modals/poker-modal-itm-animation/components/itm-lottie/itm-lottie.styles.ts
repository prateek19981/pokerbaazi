import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  MainContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%'
  } as ViewStyle,

  Lottie: {
    transform: [
      { scale: 0.78 },
      { translateY: -20 * Device.tableScale }
    ],
    height: '100%',
    width: '100%'
  } as ViewStyle
})
