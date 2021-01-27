import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Dealer: {
    position: "absolute",
    left: -17 * Device.tableScale + Device.tableWidth / 2,
    top: -17 * Device.tableScale + Device.tableHeight / 2,
    width: Device.tableScale * 35,
    height: Device.tableScale * 35
  } as ImageStyle
})
