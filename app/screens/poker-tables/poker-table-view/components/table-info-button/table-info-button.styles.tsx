import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const styles = StyleSheet.create({
  TableInfoButton: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 60,
    left: 12,
    height: 40,
    width: 40,
    borderRadius: 40,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  InfoIcon: {
    height: 40,
    width: 40,
  } as ImageStyle,

})
