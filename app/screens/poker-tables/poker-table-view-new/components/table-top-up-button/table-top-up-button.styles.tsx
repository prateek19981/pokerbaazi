import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const styles = StyleSheet.create({

  TableTopUpButton: {
    position: 'absolute',
    bottom: 50,
    right: 0,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  TopUpIcon: {
    height: 40,
    width: 52,
  } as ImageStyle,

})
