import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-tutorial.config'
import { BADGE_HEIGHT, PLAYER_WIDTH } from '../block-player/block-player.styles'
import { TOP_UP_MARGIN, TOP_UP_SIZE } from '../../components/table-top-up-button/table-top-up-button.styles'

const EXTRA_TIME_ICON_SIZE = 26 * Device.tableScale
const EXTRA_TIME_ICON_MARGIN = TOP_UP_MARGIN + TOP_UP_SIZE + (8 * Device.tableScale)

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    bottom: 2,
    left: -Device.tableShiftHorizontal + (Device.screenWidth / 2) - (PLAYER_WIDTH / 2) - EXTRA_TIME_ICON_SIZE - EXTRA_TIME_ICON_MARGIN,
    height: BADGE_HEIGHT,
    width: EXTRA_TIME_ICON_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
  },

  Icon: {
    height: EXTRA_TIME_ICON_SIZE,
    width: EXTRA_TIME_ICON_SIZE,
    alignItems: 'center',
    justifyContent: 'center'
  },

  Text: {
    top: 2 * Device.tableScale,
    padding: 0,
    color: colors.palette.black,
    includeFontPadding: false,
    fontSize: 10 * Device.tableScale,
    textAlign: 'center',
  },

})
