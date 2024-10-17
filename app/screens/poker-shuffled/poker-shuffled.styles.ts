import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ScreenContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.palette.black00
  },
  ShuffleContainer: {
    height: Device.screenHeight,
    width: Device.screenWidth
  } as ViewStyle
})
