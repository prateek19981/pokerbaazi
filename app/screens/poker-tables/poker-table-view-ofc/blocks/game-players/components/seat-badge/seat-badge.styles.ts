import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view-ofc.config'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { BADGE_DIVIDER_HEIGHT, BADGE_DIVIDER_WIDTH, BADGE_HEIGHT, BADGE_TEXT_HEIGHT, PLAYER_WIDTH } from '../../game-players.styles'

export const DEFAULT_BORDER_COLOR = colors.palette.grey70
export const AIC_BORDER_COLOR = colors.palette.brown54

export const DEFAULT_BG_COLOR = colors.palette.black1
export const AIC_BG_COLOR = colors.palette.brown28

export const styles = StyleSheet.create({
  Badge: {
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    position: 'absolute',
    top: PLAYER_WIDTH * 0.90,
    backgroundColor: DEFAULT_BG_COLOR,
    height: BADGE_HEIGHT,
    width: PLAYER_WIDTH,
    borderRadius: 6 * Device.tableScale,
    borderCurve: 'continuous',
    borderWidth: 1.3 * Device.tableScale,
    borderColor: DEFAULT_BORDER_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  CommonBadgeText: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    height: BADGE_TEXT_HEIGHT,
    lineHeight: BADGE_TEXT_HEIGHT,
    width: 60 * Device.tableScale,
  } as TextStyle,

  Username: {
    color: colors.palette.white,
    fontSize: 9.5 * Device.tableScale,
    paddingHorizontal: 3 * Device.tableScale,
  } as TextStyle,

  Balance: {
    color: colors.palette.yellow0B,
    fontSize: 11 * Device.tableScale,
    fontFamily: fonts.medium
  } as TextStyle,

  AmountBB: {
    fontSize: 8.5 * Device.tableScale,
  } as TextStyle,

  Divider: {
    position: 'absolute',
    height: BADGE_DIVIDER_HEIGHT,
    width: BADGE_DIVIDER_WIDTH,
  },
})
