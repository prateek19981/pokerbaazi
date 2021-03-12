import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  TableTopUpButton: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 75 * Device.tableScale + Device.insetTop,
    left: 10 * Device.tableScale,
    zIndex: 1,
  } as ViewStyle,

  TopUpIcon: {
    height: 30,
    width: 30
  } as ImageStyle,

})
