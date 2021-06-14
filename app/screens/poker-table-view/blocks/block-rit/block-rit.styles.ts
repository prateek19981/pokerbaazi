import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const styles = StyleSheet.create({

  RitImage: {
    display: 'none',
    position: 'relative',
    alignSelf: 'center',
    top: Device.tableHeight / 2 + 50 * Device.tableScale,
    justifyContent: "center",
    alignItems: 'center',
    height: 60,
    width: 206,
    zIndex: Z_INDEX_BLOCKS.RIT
  } as ImageStyle

})
