import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
import { BADGE_HEIGHT } from '../game-players/game-players.styles'
import { Z_INDEX_BLOCKS } from '../../../../poker-tables/poker-table-view/poker-table-view.config'
import { EXTRA_TIME_POSITION_DEFAULT } from '../../import/use-game-points'
import { SMALLER_CARD_SIZE } from '../game-cards/game-cards.styles'

const EXTRA_TIME_ICON_SIZE = 26 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    height: BADGE_HEIGHT,
    width: EXTRA_TIME_ICON_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.TIMING_EXTRA_TIMER,
    transform: [
      { translateY: EXTRA_TIME_POSITION_DEFAULT.y - SMALLER_CARD_SIZE.height - (BADGE_HEIGHT / 2) - (6 * Device.tableScale) },
      { translateX: EXTRA_TIME_POSITION_DEFAULT.x },
    ]
  } as ViewStyle,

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
