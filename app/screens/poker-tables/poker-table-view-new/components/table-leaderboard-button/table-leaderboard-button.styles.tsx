import { StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { ImageStyle } from '@components'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const styles = StyleSheet.create({

  TableLeaderboardButton: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + (62 * Device.tableScale),
    right: 10 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  LeaderboardIcon: {
    height: 56,
    width: 56
  } as ImageStyle,

})
