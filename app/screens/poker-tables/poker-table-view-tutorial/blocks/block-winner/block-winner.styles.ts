import { StyleSheet, TextStyle } from "react-native"
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-tutorial.config'

export const WINNER_SIZE = 120 * Device.tableScale
export const PLAYER_SIZE = 62 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    width: WINNER_SIZE,
    height: WINNER_SIZE,
    alignItems: 'center',
    alignContent: 'center',
    opacity: 0,
  },

  Backer: {
    position: 'absolute',
    width: PLAYER_SIZE * 2,
    height: PLAYER_SIZE * 2,
  },

  Amount: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.WINNER_LOTTIE_BUTTON,
    width: 74 * Device.tableScale,
    height: 20 * Device.tableScale,
    color: colors.palette.yellowE3,
    fontFamily: fonts.semibold,
    fontSize: 15 * Device.tableScale,
    textAlign: 'center',
    includeFontPadding: false,
    top: 5 * Device.tableScale,
  } as TextStyle,

  AmountBB: {
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.medium,
  } as TextStyle,

  LottieContainer: {
    width: WINNER_SIZE,
    height: WINNER_SIZE,
    position: 'absolute',
    transform: [{ scale: 1 }],
  },

})
