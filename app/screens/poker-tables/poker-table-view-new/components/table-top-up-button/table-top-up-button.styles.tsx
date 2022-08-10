import { StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'
import { ImageStyle } from '@components'

export const styles = StyleSheet.create({

  TableTopUpButton: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + (62 * Device.tableScale),
    left: 10 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  TopUpIcon: {
    height: 30,
    width: 30
  } as ImageStyle,

})
