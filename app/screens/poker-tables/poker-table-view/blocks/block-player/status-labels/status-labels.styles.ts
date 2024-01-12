import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../../poker-table-view.config'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const PLAYER_HEIGHT = 90.7 * Device.tableScale

export const ICON_SIZE = PLAYER_WIDTH * 0.88
export const ICON_MARGINS = (PLAYER_WIDTH - ICON_SIZE) / 2

export const styles = StyleSheet.create({

  Container: {
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
  },

  Badge: {
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
    elevation: 1000,
    position: 'absolute',
    bottom: PLAYER_WIDTH * 0.60,
    left: 0.75 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    borderRadius: 2.2 * Device.tableScale,
    borderColor: colors.palette.white,
    borderWidth: 0.5 * Device.tableScale,
    textAlign: 'center',
    paddingHorizontal: 4 * Device.tableScale,
  },

  NoteIndicator: {
    fontSize: 8,
    fontWeight: 'bold',
    color: colors.palette.white,
    backgroundColor: colors.palette.grey11,
    borderWidth: 1.3 * Device.tableScale,
    borderColor: colors.palette.grey70,
    position: 'absolute',
    textAlign: 'center',
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
    top: (PLAYER_HEIGHT / 2),
    paddingHorizontal: 2 * Device.tableScale,
    transform: [
      { translateX: (PLAYER_WIDTH * -0.49) },
      { translateY: (PLAYER_WIDTH * 0.35), },
    ],
  } as TextStyle,

  FontSmall: {
    paddingVertical: 2 * Device.tableScale,
    fontSize: 6.5 * Device.tableScale,
  },

  FontMiddle: {
    fontSize: 10 * Device.tableScale,
  },

  Icon: {
    position: 'absolute',
    height: ICON_SIZE,
    width: ICON_SIZE,
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
    top: ICON_MARGINS
  },

  Blackout: {
    position: 'absolute',
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
  },

  BadgeAllIn: { backgroundColor: colors.palette.redA8, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 33 },
  BadgeRaise: { backgroundColor: colors.palette.orange15, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 35 },
  BadgeFold: { backgroundColor: colors.palette.green36, color: colors.palette.black21, borderColor: colors.palette.black21, minWidth: Device.tableScale * 30 },
  BadgeCall: { backgroundColor: colors.palette.green4E, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 35 },
  BadgeCheck: { backgroundColor: colors.palette.green4E, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 35 },
  BadgeStraddle: { backgroundColor: colors.palette.blueC9, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 45 },
  BadgeSB: { backgroundColor: colors.palette.blueC9, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 22 },
  BadgeBB: { backgroundColor: colors.palette.blueC9, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 22 },
  BadgeMuck: { backgroundColor: colors.palette.black75, color: colors.palette.white, borderColor: colors.palette.white, width: PLAYER_WIDTH },
  BadgeWaitingForBlinds: { backgroundColor: colors.palette.black75, color: colors.palette.white, borderColor: colors.palette.white, width: PLAYER_WIDTH },
  BadgeExtraTime: { backgroundColor: colors.palette.black75, color: colors.palette.white, borderColor: colors.palette.white, width: PLAYER_WIDTH },
  BadgeDisconnectedTime: { backgroundColor: colors.palette.black75, color: colors.palette.white, borderColor: colors.palette.white, width: PLAYER_WIDTH },
  BadgeWaitingForRebuy: { backgroundColor: colors.palette.black75, color: colors.palette.white, borderColor: colors.palette.white, width: PLAYER_WIDTH },
})
