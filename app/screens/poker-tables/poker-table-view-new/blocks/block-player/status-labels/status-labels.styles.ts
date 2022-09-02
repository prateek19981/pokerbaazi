import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../../poker-table-view-new.config'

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
    position: 'absolute',
    textAlign: 'center',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    borderRadius: 2 * Device.tableScale,
    alignSelf: 'flex-start',
    width: 'auto',
    left: 0.75 * Device.tableScale,
    // right: 2 * Device.tableScale,
    borderColor: colors.palette.white,
    borderWidth: 0.5 * Device.tableScale,
  },

  NoteIndicator: {
    fontSize: 8,
    fontWeight: 'bold',
    backgroundColor: colors.palette.lighterGrey,
    borderRadius: 2.5 * Device.tableScale,
    position: 'absolute',
    height: 10 * Device.tableScale,
    width: 10 * Device.tableScale,
    textAlign: 'center',
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
    top: (PLAYER_HEIGHT / 2)
  },

  FontSmall: {
    fontSize: 7 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
    paddingVertical: 2.5 * Device.tableScale,
    lineHeight: 8 * Device.tableScale,
    top: PLAYER_WIDTH * 0.65,
  },

  FontMiddle: {
    fontSize: 10 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
    lineHeight: 12 * Device.tableScale,
    paddingVertical: 0,
    top: PLAYER_WIDTH * 0.67,
  },

  FontLarge: {
    fontSize: 12 * Device.tableScale,
    paddingHorizontal: 0,
    paddingVertical: 0,
    lineHeight: 14 * Device.tableScale,
    top: PLAYER_WIDTH * 0.65,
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

  BadgeAllIn: { backgroundColor: colors.palette.redA8, color: colors.palette.white },
  BadgeRaise: { backgroundColor: colors.palette.orangeD3, color: colors.palette.white },
  BadgeFold: { backgroundColor: colors.palette.green36, color: colors.palette.black21, borderColor: colors.palette.black21, },
  BadgeCall: { backgroundColor: colors.palette.green4C, color: colors.palette.white },
  BadgeCheck: { backgroundColor: colors.palette.green4C, color: colors.palette.white },
  BadgeStraddle: { backgroundColor: colors.palette.blueC9, color: colors.palette.white },
  BadgeSB: { backgroundColor: colors.palette.blueC9, color: colors.palette.white },
  BadgeBB: { backgroundColor: colors.palette.blueC9, color: colors.palette.white },
  BadgeMuck: { backgroundColor: colors.palette.black75, color: colors.palette.white, width: PLAYER_WIDTH, borderRadius: 0 },
  BadgeWaitingForBlinds: { backgroundColor: colors.palette.black75, color: colors.palette.white, width: PLAYER_WIDTH, borderRadius: 0 },
  BadgeExtraTime: { backgroundColor: colors.palette.black75, color: colors.palette.white, width: PLAYER_WIDTH, borderRadius: 0, },
  BadgeDisconnectedTime: { backgroundColor: colors.palette.black75, color: colors.palette.white, width: PLAYER_WIDTH, borderRadius: 0 },
  BadgeWaitingForRebuy: { backgroundColor: colors.palette.black75, color: colors.palette.white, width: PLAYER_WIDTH, borderRadius: 0 },
})
