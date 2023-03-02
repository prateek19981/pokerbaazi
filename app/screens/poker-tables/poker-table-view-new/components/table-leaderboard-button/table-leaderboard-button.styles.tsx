import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const styles = StyleSheet.create({
  TableLeaderboardButton: {
    height: 44,
    width: 44,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 60,
    right: 10,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  LeaderboardIcon: {
    height: 40,
    width: 40,
  } as ImageStyle,
  CircleProgress: {
    position: 'absolute',
    top: 0,
  },
})
