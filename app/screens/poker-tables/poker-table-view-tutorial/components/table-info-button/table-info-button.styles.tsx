import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-tutorial.config'

export const styles = StyleSheet.create({
  TableInfoButton: {
    height: 44,
    width: 44,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 10,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  TopPosition: {
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 60,
  },

  BottomPosition: {
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 120,
  },

  InfoIcon: {
    height: 40,
    width: 40,
  } as ImageStyle,

})
