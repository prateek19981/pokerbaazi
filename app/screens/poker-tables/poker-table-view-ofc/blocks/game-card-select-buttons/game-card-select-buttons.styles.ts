import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  IconContainer: {
    position: 'absolute',
    paddingVertical: 8 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
  } as ViewStyle,
  Icon: {
    marginLeft: 6 * Device.tableScale,
    height: 28 * Device.tableScale,
    width: 28 * Device.tableScale,
  },
})
