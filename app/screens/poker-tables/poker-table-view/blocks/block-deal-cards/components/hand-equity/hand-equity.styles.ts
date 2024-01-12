import { StyleSheet, TextStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const PERCENTAGE_WIDTH = 39 * Device.tableScale
// export const PERCENTAGE_HEIGHT = 14 * Device.tableScale

export const styles = StyleSheet.create({
  Percentage: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PERCENTAGE,
    borderRadius: 2 * Device.tableScale,
    textAlign: 'center',
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    backgroundColor: colors.palette.red121,
    // height: PERCENTAGE_HEIGHT,
    paddingVertical: Device.tableScale,
    width: PERCENTAGE_WIDTH,
    includeFontPadding: false,
    top: 2,
    left: 0
  } as TextStyle,
})
