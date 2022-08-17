import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const PLAYER_HEIGHT = 90.7 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    alignItems: 'center',
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
  },

  Players: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    alignItems: 'center',
  },

  Background: {
    position: 'absolute',
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
  },

  Backer: {
    width: PLAYER_WIDTH * 0.925,
    height: PLAYER_WIDTH * 0.925,
  },

  Avatar: {
    position: 'absolute',
    overflow: 'hidden',
    width: PLAYER_WIDTH * 0.925,
    height: PLAYER_WIDTH * 0.88,
    transform: [{ translateY: PLAYER_WIDTH * 0.0125 }],
  },

  NoteIndicator: {
    fontSize: 8,
    fontWeight: 'bold',
    borderColor: colors.palette.black75,
    borderWidth: 0.5 * Device.tableScale,
    backgroundColor: colors.palette.lighterGrey,
    borderRadius: 2.5 * Device.tableScale,
    position: 'absolute',
    transform: [{ translateY: PLAYER_WIDTH * 1.04 }, { translateX: PLAYER_WIDTH * -0.49 }],
    height: 16 * Device.tableScale,
    width: 16 * Device.tableScale,
    textAlign: 'center',
    zIndex: 5,
  },

  Username: {
    position: 'absolute',
    transform: [{ translateY: PLAYER_WIDTH * 0.68 }],
    marginHorizontal: 3 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    textAlign: 'center',
    lineHeight: 12 * Device.tableScale,
    height: '50%',
    width: 60 * Device.tableScale,
    includeFontPadding: false,
    paddingVertical: 0,
  },

  Balance: {
    position: 'absolute',
    transform: [{ translateY: PLAYER_WIDTH * 0.978 }],
    color: colors.palette.yellow0B,
    fontFamily: fonts.regular,
    fontSize: 12 * Device.tableScale,
    textAlign: 'center',
    lineHeight: 12 * Device.tableScale,
    height: '50%',
    includeFontPadding: false,
    width: 60 * Device.tableScale,
    paddingVertical: 0,
  },

})
