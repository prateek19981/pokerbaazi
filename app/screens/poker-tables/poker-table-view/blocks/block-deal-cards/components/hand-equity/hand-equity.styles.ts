import { StyleSheet, TextStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const PERCENTAGE_WIDTH = 42 * Device.tableScale

export const styles = StyleSheet.create({
  Percentage: {
    position: 'absolute',
    overflow: 'hidden',
    zIndex: Z_INDEX_BLOCKS.PERCENTAGE,
    borderRadius: 3 * Device.tableScale,
    textAlign: 'center',
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    backgroundColor: colors.palette.red121,
    paddingVertical: Device.tableScale,
    width: PERCENTAGE_WIDTH,
    includeFontPadding: false,
    top: 2,
    left: 0
  } as TextStyle,
})
