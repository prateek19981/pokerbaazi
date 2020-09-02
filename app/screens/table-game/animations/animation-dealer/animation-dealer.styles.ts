import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Dealer: {
    position: "absolute",
    left: -17 * Device.tableScale + Device.tableWidth / 2,
    top: -17 * Device.tableScale + Device.tableHeight / 2,
  } as ImageStyle
})
