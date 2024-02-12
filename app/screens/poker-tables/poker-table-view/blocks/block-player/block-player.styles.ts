import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const PLAYER_HEIGHT = 90.7 * Device.tableScale
export const BADGE_HEIGHT = 34 * Device.tableScale
export const BADGE_DIVIDER_HEIGHT = 2 * Device.tableScale
export const BADGE_DIVIDER_WIDTH = PLAYER_WIDTH * 0.8
export const BADGE_TEXT_HEIGHT = (BADGE_HEIGHT - Device.tableScale) / 2

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PLAYER,
    alignItems: 'center',
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
  },

  TypesDivider: {
    height: 2 * Device.tableScale,
    width: '100%',
  },
})
