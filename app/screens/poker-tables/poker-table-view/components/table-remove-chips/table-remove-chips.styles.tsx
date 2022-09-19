import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  TableRemoveChipsButton: {
    height: 44,
    width: 44,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 60,
    left: 10,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  RemoveChipsIcon: {
    height: 30,
    width: 30,
  } as ImageStyle,

})
