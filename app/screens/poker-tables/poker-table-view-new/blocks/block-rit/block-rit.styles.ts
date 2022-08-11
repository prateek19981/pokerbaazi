import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    alignSelf: 'center',
    top: Device.tableHeight / 2 + 45 * Device.tableScale,
    justifyContent: "center",
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.RIT
  },

  Image: {
    height: 60,
    width: 206,
  }

})
