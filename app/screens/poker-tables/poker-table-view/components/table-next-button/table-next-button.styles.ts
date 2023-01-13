import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const styles = StyleSheet.create({
  TableNextButton: {
    height: 20,
    width: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 55,
    right: 10,
    zIndex: Z_INDEX_BLOCKS.COMMON_BUTTON,
    padding: 15,
  } as ViewStyle,

  CloseButton: {
    height: 20,
    width: 20,
  } as ImageStyle,

})
