import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
export const styles = StyleSheet.create({
  CellBadge: {
    position: 'absolute',
    alignSelf: 'center',
    height: 130 * Device.tableScale,
    width: 159 * Device.tableScale,
    zIndex: 15,
  } as ViewStyle,

  CellBadgeBottom: {
    height: 200 * Device.tableScale,
    width: 244 * Device.tableScale,
  } as ViewStyle,

  CellBadgeImage: {
    height: '100%',
    width: '100%',
  }

})
