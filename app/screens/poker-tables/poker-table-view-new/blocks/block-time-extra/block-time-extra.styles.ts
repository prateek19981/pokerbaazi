import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    bottom: 8 * Device.tableScale,
    left: 70 * Device.tableScale,
    height: 28 * Device.tableScale,
    width: 28 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
  },

  Icon: {
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
  },

  Text: {
    left: 0,
    top: 2.5 * Device.tableScale,
    right: 0,
    bottom: 0,
    padding: 0,
    color: colors.palette.black,
    includeFontPadding: false,
    fontSize: 10,
    textAlign: 'center',
  },

})
