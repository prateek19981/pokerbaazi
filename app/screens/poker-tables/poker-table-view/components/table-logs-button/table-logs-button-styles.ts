import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  TableLogsButton: {
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 120,
    left: 15,
    zIndex: Z_INDEX_BLOCKS.TABLE_LOGS,
  } as ViewStyle,

  LogsButton: {
    height: 32,
    width: 32,
  } as ImageStyle,

})
