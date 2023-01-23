import { Device } from '@baazi-games/rn-utils-device'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

const barHeight = Math.ceil(12 * Device.tableScale)

export const styles = StyleSheet.create({
  TableNextButton: {
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.tableHeight + 1.25 * Device.tableShift + 2 * Device.tableScale - barHeight,
    right: 10,
    zIndex: 11,
    padding: 15,
  } as ViewStyle,

  CloseButton: {
    height: 42,
    width: 42,
  } as ImageStyle,

})
