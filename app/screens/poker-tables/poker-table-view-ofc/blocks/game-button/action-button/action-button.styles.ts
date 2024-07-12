import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { LARGER_CARD_SIZE } from '../../game-cards/game-cards.styles'
import { GAME_BUTTON_POSITION_DEFAULT } from '../../../import/use-game-points'

const WIDTH = 80 * Device.tableScale
const HEIGHT = 30 * Device.tableScale
const GRADIENT_HEIGHT = 27 * Device.tableScale
const TOTAL_CONTAINER_WIDTH = (LARGER_CARD_SIZE.width * 5) + (LARGER_CARD_SIZE.margin * 8)
const BUTTON_SHIFT = (TOTAL_CONTAINER_WIDTH / 2) - (WIDTH / 2)
export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    backgroundColor: colors.palette.orangeC0B,
    width: WIDTH,
    height: HEIGHT,
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderRadius: 5 * Device.tableScale,
    overflow: 'hidden',
  } as ViewStyle,

  PositionLeft: {
    transform: [
      { translateY: GAME_BUTTON_POSITION_DEFAULT.y },
      { translateX: GAME_BUTTON_POSITION_DEFAULT.x - BUTTON_SHIFT }
    ],
  },

  PositionRight: {
    transform: [
      { translateY: GAME_BUTTON_POSITION_DEFAULT.y },
      { translateX: GAME_BUTTON_POSITION_DEFAULT.x + BUTTON_SHIFT }
    ],
  },

  ContainerGradient: {
    width: WIDTH,
    height: GRADIENT_HEIGHT,
    borderRadius: 5 * Device.tableScale,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12 * Device.tableScale,
  } as TextStyle,

  HitSlop: { top: 10, bottom: 10, right: 5 }

})
