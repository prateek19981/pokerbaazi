import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device, toRound } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const CHIP_SIZE = toRound(15 * Device.tableScale, 2) || Math.round(15 * Device.tableScale)
export const STACK_CHIP_WIDTH = toRound(15 * Device.tableScale, 2) || Math.round(15 * Device.tableScale)
export const STACK_CHIP_HEIGHT = toRound(21 * Device.tableScale, 2) || Math.round(21 * Device.tableScale)
export const BET_CHIP_HEIGHT = toRound(18 * Device.tableScale, 2) || Math.round(18 * Device.tableScale)
export const BET_CHIP_WIDTH = toRound(70 * Device.tableScale, 2) || Math.round(70 * Device.tableScale)

export const styles = StyleSheet.create({

  Chip: {
    height: CHIP_SIZE,
    width: CHIP_SIZE,
    zIndex: Z_INDEX_BLOCKS.MOVE_CHIPS
  },

  StackChip: {
    height: STACK_CHIP_HEIGHT,
    width: STACK_CHIP_WIDTH,
    bottom: (BET_CHIP_HEIGHT - STACK_CHIP_WIDTH) / 1.5,
    marginLeft: Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.MOVE_CHIPS
  },

  Container: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BET_CHIP_HEIGHT / 2,
    height: BET_CHIP_HEIGHT,
    width: BET_CHIP_WIDTH,
    zIndex: Z_INDEX_BLOCKS.MOVE_CHIPS,
    backgroundColor: colors.palette.blackT30
  },

  Amount: {
    flex: 1,
    padding: 0,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.medium
  } as TextStyle,

  AmountBB: {
    fontSize: 8 * Device.tableScale,
    color: colors.palette.yellow6D6
  } as TextStyle,

  WinChip: {
    position: 'absolute',
    height: CHIP_SIZE,
    width: CHIP_SIZE,
    zIndex: Z_INDEX_BLOCKS.MOVE_CHIPS
  }

})
