import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { PLAYER_HEIGHT, PLAYER_WIDTH } from '../game-players/game-players.styles'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-ofc.config'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    alignItems: 'center',
    alignContent: 'center',
  } as ViewStyle,

  AmountText: {
    position: 'absolute',
    width: 64 * Device.tableScale,
    marginVertical: 2 * Device.tableScale,
    borderRadius: 4 * Device.tableScale,
    color: colors.palette.yellowF8CA,
    fontFamily: fonts.semibold,
    fontSize: 15 * Device.tableScale,
    textAlign: 'center',
    textShadowColor: colors.palette.black00,
    textShadowOffset: { width: 0, height: 1.5 * Device.tableScale },
    textShadowRadius: 0,
    zIndex: Z_INDEX_BLOCKS.WINNER_AMOUNT
  } as TextStyle,

  AmountTextLoser: {
    color: colors.palette.redFE48,
  } as TextStyle,

  LottieContainer: {
    position: 'absolute',
    width: PLAYER_WIDTH * 1.8,
    height: PLAYER_HEIGHT * 1.8,
    transform: [{ scale: 1.4 }],
    top: -25 * Device.tableScale,
  },
})
