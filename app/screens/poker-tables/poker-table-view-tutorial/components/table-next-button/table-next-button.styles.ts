import { Device } from '@baazi-games/rn-utils-device'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

const barHeight = Math.ceil(12 * Device.tableScale)

export const styles = StyleSheet.create({
  TableNextButton: {
    height: 50 * Device.tableScale,
    width: 50 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.tableHeight + 1.25 * Device.tableShift + 2 * Device.tableScale - barHeight,
    right: 10 * Device.tableScale,
    zIndex: 14,
    padding: 15 * Device.tableScale,
  } as ViewStyle,

  NextButton: {
    height: 42 * Device.tableScale,
    width: 42 * Device.tableScale,
  } as ImageStyle,

})
