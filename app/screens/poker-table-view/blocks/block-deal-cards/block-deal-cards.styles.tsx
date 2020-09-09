import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
  } as ViewStyle,
  Card: {
    height: 40 * Device.tableScale,
    width: 30 * Device.tableScale,
  } as ViewStyle,
})
