import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../../../theme'
import { Device, toRound } from '../../../../../utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const CHIP_SIZE = toRound(16 * Device.tableScale, 2) ?? 0
export const BET_CHIP_HEIGHT = toRound(18 * Device.tableScale, 2) ?? 0
export const BET_CHIP_WIDTH = toRound(70 * Device.tableScale, 2) ?? 0
export const BET_CHIP_AMOUNT_WIDTH = BET_CHIP_WIDTH - CHIP_SIZE

export const styles = StyleSheet.create({
  TotalPot: {
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: 12 * Device.tableScale,
    lineHeight: 19 * Device.tableScale,
    color: colors.palette.white,
    position: 'absolute',
    left: (Device.tableWidth / 4) * Device.tableScale,
    right: (Device.tableWidth / 4) * Device.tableScale,
    top: Device.tableHeight / 2 - 107 * Device.tableScale,
    height: 24 * Device.tableScale,
    padding: 0,
  },

  SplashPot: {
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: 12 * Device.tableScale,
    lineHeight: 19 * Device.tableScale,
    color: colors.palette.yellowF7,
    position: 'absolute',
    right: (Device.tableWidth / 4) * Device.tableScale,
    top: Device.tableHeight / 2 - 107 * Device.tableScale,
    height: 24 * Device.tableScale,
    padding: 0,
  },

  PotWithSplash: {
    left: 0,
    right: (Device.tableWidth / 8) * Device.tableScale,
    marginRight: 16,
  },

  Chip: {
    height: CHIP_SIZE,
    width: CHIP_SIZE,
    backgroundColor: colors.palette.transparent,
    zIndex: Z_INDEX_BLOCKS.MOVE_CHIPS,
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
    fontFamily: fonts.regular,
    paddingLeft: CHIP_SIZE,
    height: BET_CHIP_HEIGHT,
    width: BET_CHIP_WIDTH,
    borderRadius: BET_CHIP_HEIGHT / 2,
    backgroundColor: colors.palette.black25,
  },

})
