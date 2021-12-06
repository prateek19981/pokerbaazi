import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const containerHeight = 32 * Device.tableScale

export const styles = StyleSheet.create({

  HandStrengthInput: {
    color: colors.palette.whiteFF,
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    lineHeight: 11 * Device.tableScale,
    height: containerHeight / 2,
    width: 85 * Device.tableScale,
    paddingVertical: 0,
    includeFontPadding: false,
    opacity: 0,
    position: 'absolute',
    bottom: 11,
    zIndex: Z_INDEX_BLOCKS.HAND_STRENGTH,
    left: Device.tableWidth / 2 + 38 * Device.tableScale,
    marginLeft: 4 * Device.tableScale,
  } as TextStyle

})
