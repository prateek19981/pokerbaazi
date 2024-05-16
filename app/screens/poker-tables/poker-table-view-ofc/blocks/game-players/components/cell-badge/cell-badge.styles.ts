import { StyleSheet } from 'react-native'
import { Device } from '@utils'
export const styles = StyleSheet.create({
  CellBadge: {
    position: 'absolute',
    alignSelf: 'center',
    height: 130 * Device.tableScale,
    width: 159 * Device.tableScale,
    zIndex: 15
  },

  CellBadgeBottom: {
    height: 200 * Device.tableScale,
    width: 244 * Device.tableScale,
  },

})
