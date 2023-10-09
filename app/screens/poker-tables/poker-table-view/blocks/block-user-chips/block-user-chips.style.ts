import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device, toRound } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const CHIP_SIZE = toRound(15 * Device.tableScale, 2)
export const BET_CHIP_HEIGHT = toRound(18 * Device.tableScale, 2)
export const BET_CHIP_WIDTH = toRound(70 * Device.tableScale, 2)
export const CHIP_SIZE_LEFT_MARGIN = (BET_CHIP_HEIGHT - CHIP_SIZE) / 3

export const BET_CHIP_AMOUNT_WIDTH = BET_CHIP_WIDTH - CHIP_SIZE

export const styles = StyleSheet.create({

  Chip: {
    height: CHIP_SIZE,
    width: CHIP_SIZE,
    backgroundColor: colors.transparent,
    zIndex: Z_INDEX_BLOCKS.MOVE_CHIPS,
    marginLeft: 2 * Device.tableScale,
  },

  Container: {
    position: 'absolute',
    flexDirection: 'row',
    overflow: 'hidden',
    alignItems: 'center',
    borderRadius: BET_CHIP_HEIGHT / 2,
    height: BET_CHIP_HEIGHT,
    width: BET_CHIP_WIDTH,
    zIndex: Z_INDEX_BLOCKS.MOVE_CHIPS,
  },

  Amount: {
    position: 'absolute',
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.medium,
    paddingLeft: CHIP_SIZE,
    height: BET_CHIP_HEIGHT,
    width: BET_CHIP_WIDTH,
    borderRadius: BET_CHIP_HEIGHT / 2,
    backgroundColor: colors.palette.blackT30,
    marginLeft: CHIP_SIZE_LEFT_MARGIN,
  } as TextStyle,

  AmountBB: {
    fontSize: 8.5 * Device.tableScale,
    color: colors.palette.yellow6D6,
    fontFamily: fonts.medium
  } as TextStyle,
})
