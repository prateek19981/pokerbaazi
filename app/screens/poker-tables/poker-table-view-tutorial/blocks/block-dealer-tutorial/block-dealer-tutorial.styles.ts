import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-tutorial.config'

export const styles = StyleSheet.create({

  Container: {
    position: "absolute",
    width: Device.tableScale * 35,
    height: Device.tableScale * 35,
    zIndex: Z_INDEX_BLOCKS.DEALER,
  },

  ShadowStyle: {
    width: Device.tableScale * 48,
    height: Device.tableScale * 48,
  }

})
