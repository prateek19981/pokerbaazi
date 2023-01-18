import { Device } from '@baazi-games/rn-utils-device'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const barHeight = Math.ceil(12 * Device.tableScale)

export const styles = StyleSheet.create({
  TableNextButton: {
    height: 20,
    width: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.tableHeight + 1.25 * Device.tableShift + 2 * Device.tableScale - barHeight,
    right: 10,
    zIndex: Z_INDEX_BLOCKS.COMMON_BUTTON,
    padding: 15,
  } as ViewStyle,

  CloseButton: {
    height: 20,
    width: 20,
  } as ImageStyle,

})
