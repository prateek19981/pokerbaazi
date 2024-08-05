import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../../poker-table-view.config'
import { BADGE_HEIGHT } from '../block-player.styles'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const PLAYER_HEIGHT = 90.7 * Device.tableScale

export const ICON_SIZE = PLAYER_WIDTH * 0.88
export const ICON_MARGINS = (PLAYER_WIDTH - ICON_SIZE) / 2

export const NOTE_INDICATOR_SIZE = 12 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
    elevation: 1000,
  } as ViewStyle,

  Badge: {
    position: 'absolute',
    bottom: PLAYER_WIDTH * 0.58,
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
    backgroundColor: colors.palette.grey546,
    borderRadius: 3 * Device.tableScale,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    bottom: (BADGE_HEIGHT / 2) - (NOTE_INDICATOR_SIZE / 2),
    left: -(NOTE_INDICATOR_SIZE / 2),
    height: NOTE_INDICATOR_SIZE,
    width: NOTE_INDICATOR_SIZE,
  } as ViewStyle,

  NoteIndicatorText: {
    fontSize: 7 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  FontXSmall: {
    paddingVertical: 2 * Device.tableScale,
    fontSize: 7 * Device.tableScale,
    fontFamily: fonts.medium,
  },

  FontSmall: {
    paddingVertical: 1 * Device.tableScale,
    fontSize: 8 * Device.tableScale,
    fontFamily: fonts.medium,
  },

  FontMiddle: {
    fontSize: 10 * Device.tableScale,
  },

  Icon: {
    position: 'absolute',
    height: ICON_SIZE,
    width: ICON_SIZE,
    top: ICON_MARGINS
  },

  Blackout: {
    position: 'absolute',
    width: PLAYER_WIDTH + 1,
    height: PLAYER_HEIGHT + 1,
    opacity: 0.5,
    top: -6
  },

  BadgeAllIn: { backgroundColor: colors.palette.redA8, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 33 },
  BadgeRaise: { backgroundColor: colors.palette.orange15, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 35 },
  BadgeFold: { backgroundColor: colors.palette.green36, color: colors.palette.black21, borderColor: colors.palette.black21, minWidth: Device.tableScale * 30 },
  BadgeCall: { backgroundColor: colors.palette.green4E, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 35 },
  BadgeCheck: { backgroundColor: colors.palette.green4E, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 35 },
  BadgeStraddle: { backgroundColor: colors.palette.blueC9, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 45 },
  BadgeSB: { backgroundColor: colors.palette.blueC9, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 22 },
  BadgeBB: { backgroundColor: colors.palette.blueC9, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 22 },
  BadgeMuck: { backgroundColor: colors.palette.grey42B, color: colors.palette.white, borderColor: colors.palette.white, minWidth: Device.tableScale * 35 },
  BadgeWaitingForBlinds: { backgroundColor: colors.palette.grey42B, color: colors.palette.white, borderColor: colors.palette.white, width: PLAYER_WIDTH },
  BadgeExtraTime: { backgroundColor: colors.palette.grey42B, color: colors.palette.white, borderColor: colors.palette.white, width: PLAYER_WIDTH },
  BadgeDisconnectedTime: { backgroundColor: colors.palette.grey42B, color: colors.palette.white, borderColor: colors.palette.white, width: PLAYER_WIDTH },
  BadgeWaitingForRebuy: { backgroundColor: colors.palette.grey42B, color: colors.palette.white, borderColor: colors.palette.white, width: PLAYER_WIDTH },
})
