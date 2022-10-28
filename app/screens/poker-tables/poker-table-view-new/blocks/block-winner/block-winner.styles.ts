import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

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
    width: 66 * Device.tableScale,
    height: 20 * Device.tableScale,
    color: colors.palette.yellowE3,
    fontFamily: fonts.medium,
    fontSize: 16 * Device.tableScale,
    textAlign: 'center',
    includeFontPadding: false,
  },

  Types: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 7 * Device.tableScale,
    lineHeight: 7 * Device.tableScale,
    textAlign: 'center',
    includeFontPadding: false,
    paddingTop: 4 * Device.tableScale,
    paddingBottom: 2 * Device.tableScale,
  },

  TypesContainer: {
    flex: 1,
    position: 'absolute',
    top: 122 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.WINNER_LOTTIE_BUTTON,
    width: PLAYER_SIZE,
  },

  TypesBackground: {
    position: 'absolute',
    height: '100%',
    width: '100%',
  },

  TypesDivider: {
    height: 2 * Device.tableScale,
    width: '100%',
  },

  LottieContainer: {
    position: 'absolute',
  },

})
