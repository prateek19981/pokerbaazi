import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const styles = StyleSheet.create({
  TableBonusButton: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + (110 * Device.tableScale),
    right: 10 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  BonusIcon: {
    height: 32,
    width: 32
  } as ImageStyle,
})
