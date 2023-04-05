import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  NpsBackgroundImage: {
    width: 72,
    height: 72,
    marginBottom: 13 * Device.tableScale,
  } as ViewStyle,
  MedalAnimation: {
    width: 72,
    height: 72,
    marginTop: -2 * Device.tableScale,
  } as ViewStyle,
})
