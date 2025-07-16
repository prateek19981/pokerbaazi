import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Chip: {
    position: 'absolute',
    height: 16 * Device.tableScale,
    width: 16 * Device.tableScale
  } as ImageStyle
})
