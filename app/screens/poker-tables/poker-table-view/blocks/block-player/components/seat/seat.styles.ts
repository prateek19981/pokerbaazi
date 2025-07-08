import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { PLAYER_HEIGHT, PLAYER_WIDTH } from '../../block-player.styles'
import { Device } from '@baazi-games/rn-utils-device'

const LOTTIE_HEIGHT = 140 * Device.tableScale
const LOTTIE_WIDTH = LOTTIE_HEIGHT * (800 / 1000)

export const styles = StyleSheet.create({
  Players: {
    display: 'none',
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    alignItems: 'center'
  } as ViewStyle,

  EliminationLottie: {
    top: -84 * Device.tableScale,
    height: LOTTIE_HEIGHT,
    width: LOTTIE_WIDTH,
    zIndex: Z_INDEX_BLOCKS.PLAYER + 1
  }
})
