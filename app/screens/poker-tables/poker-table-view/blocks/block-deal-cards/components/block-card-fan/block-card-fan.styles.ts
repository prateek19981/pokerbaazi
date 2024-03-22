import { StyleSheet } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  CardFan: {
    width: 34 * Device.tableScale,
    height: 25 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.DEAL_CARDS,
  },
})
