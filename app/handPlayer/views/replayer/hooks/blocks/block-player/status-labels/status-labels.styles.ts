import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../../../../theme'
import { Device } from '../../../../../../utils'
import { Z_INDEX_BLOCKS } from '../../../poker-table-view.config'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const PLAYER_HEIGHT = 90.7 * Device.tableScale

const BADGE_WIDTH_SB = 25 * Device.tableScale
const BADGE_WIDTH_FOLD = 40 * Device.tableScale
const BADGE_WIDTH_STRADDLE = 50 * Device.tableScale

export const ICON_SIZE = PLAYER_WIDTH * 0.88
export const ICON_MARGINS = (PLAYER_WIDTH - ICON_SIZE) / 2

export const styles = StyleSheet.create({
  Container: {
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
  },

  Badge: {
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
    position: 'absolute',
    bottom: PLAYER_WIDTH * 0.6,
    left: 0.75 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    borderRadius: 2.2 * Device.tableScale,
    borderColor: colors.palette.white,
    borderWidth: 0.5 * Device.tableScale,
    alignSelf: 'center',
    textAlign: 'center',
    paddingHorizontal: 4 * Device.tableScale,
    paddingVertical: 0,
    height: 14 * Device.tableScale,
  },

  FontSmall: {
    lineHeight: 7.5 * Device.tableScale,
    fontSize: 6.5 * Device.tableScale,
  },

  FontMiddle: {
    lineHeight: 12 * Device.tableScale,
    fontSize: 10 * Device.tableScale,
  },

  Icon: {
    position: 'absolute',
    height: ICON_SIZE,
    width: ICON_SIZE,
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
    top: ICON_MARGINS,
  },

  Blackout: {
    position: 'absolute',
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    zIndex: Z_INDEX_BLOCKS.PLAYER_BADGE,
  },

  BadgeAllIn: {
    backgroundColor: colors.palette.redA8,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    width: BADGE_WIDTH_FOLD,
  },
  BadgeRaise: {
    backgroundColor: colors.palette.orange15,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    width: BADGE_WIDTH_FOLD,
  },
  BadgeFold: {
    backgroundColor: colors.palette.green36,
    color: colors.palette.black21,
    borderColor: colors.palette.black21,
    width: BADGE_WIDTH_FOLD,
  },
  BadgeCall: {
    backgroundColor: colors.palette.green4E,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    width: BADGE_WIDTH_FOLD,
  },
  BadgeCheck: {
    backgroundColor: colors.palette.green4E,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    width: BADGE_WIDTH_FOLD,
  },
  BadgeStraddle: {
    backgroundColor: colors.palette.blueC9,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    width: BADGE_WIDTH_STRADDLE,
  },
  BadgeSB: {
    backgroundColor: colors.palette.blueC9,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    width: BADGE_WIDTH_SB,
  },
  BadgeBB: {
    backgroundColor: colors.palette.blueC9,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    width: BADGE_WIDTH_SB,
  },
  BadgePostBB: {
    backgroundColor: colors.palette.blueC9,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    width: BADGE_WIDTH_STRADDLE,
  },
  BadgeMuck: {
    backgroundColor: colors.palette.black75,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    width: PLAYER_WIDTH,
  },
})
