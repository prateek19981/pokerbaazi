import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  TableRemoveChipsButton: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + (62 * Device.tableScale),
    left: 10 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  RemoveChipsIcon: {
    height: 40,
    width: 40,
    backgroundColor: colors.palette.black00,
    borderRadius: 20
  } as ImageStyle,

})
