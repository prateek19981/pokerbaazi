import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Dealer: {
    position: "absolute",
    left: Device.tableWidth / 2 - (17 * Device.tableScale),
    top: Device.tableHeight / 2 - (17 * Device.tableScale),
    width: Device.tableScale * 35,
    height: Device.tableScale * 35,
    zIndex: 100,
  }
})
