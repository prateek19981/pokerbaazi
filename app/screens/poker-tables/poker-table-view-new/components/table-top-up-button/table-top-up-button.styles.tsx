import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({

  TableTopUpButton: {
    position: 'absolute',
    bottom: 50,
    right: -Device.tableShiftHorizontal,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,

  TopUpIcon: {
    height: 40,
    width: 52,
  } as ImageStyle,

})
