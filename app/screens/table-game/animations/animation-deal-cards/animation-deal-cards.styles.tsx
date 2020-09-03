import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
  } as ViewStyle,
  CardBig: {
    height: 40 * Device.tableScale,
    width: 30 * Device.tableScale,
  } as ViewStyle,
  CardSmall: {
    borderRadius: 2.5,
    height: 20 * Device.tableScale,
    width: 15 * Device.tableScale,
  } as ViewStyle
})
