import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-tutorial.config'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  TableCloseButton: {
    height: 20 * Device.tableScale,
    width: 20 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (!(Device.isIphoneX || Device.isAndroid) ? 10 : 55) * Device.tableScale,
    right: 10,
    zIndex: Z_INDEX_BLOCKS.COMMON_BUTTON,
    padding: 15,
  } as ViewStyle,

  CloseButton: {
    height: 18 * Device.tableScale,
    width: 18 * Device.tableScale,
  } as ImageStyle,

})
