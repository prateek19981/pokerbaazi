import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const WINNER_SIZE = 120 * Device.tableScale
export const PLAYER_SIZE = 62 * Device.tableScale
export const RIVE_SIZE = PLAYER_SIZE * 2
export const RIVE_TOP = 0 * Device.tableScale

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
    width: 66 * Device.tableScale,
    height: 20 * Device.tableScale,
    color: colors.palette.yellowE3,
    fontFamily: fonts.medium,
    fontSize: 16 * Device.tableScale,
    textAlign: 'center',
    includeFontPadding: false,
  },

  LottieContainer: {
    position: 'absolute',
    transform: [{ scale: 1 }],
  },

  RiveUrl: {
    position: 'absolute',
    top: RIVE_TOP,
    left: RIVE_TOP,
    width: RIVE_SIZE,
    height: RIVE_SIZE,
    borderRadius: 100,
  },

})
