import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../../poker-table-view-new.config'
import { CARD_HEIGHT } from '../block-deal-cards.styles'

export const PERCENTAGE_WIDTH = 38 * Device.tableScale
export const PERCENTAGE_HEIGHT = 14 * Device.tableScale

export const styles = StyleSheet.create({
  Percentage: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PERCENTAGE,
    borderRadius: 2 * Device.tableScale,
    textAlign: 'center',
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.whiteFF,
    backgroundColor: colors.palette.red121,
    height: PERCENTAGE_HEIGHT,
    width: PERCENTAGE_WIDTH,
    paddingTop: 0,
    paddingBottom: 0,
    includeFontPadding: false,
    top: CARD_HEIGHT - PERCENTAGE_HEIGHT,
  }
})
