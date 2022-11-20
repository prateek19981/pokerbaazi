import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'
import { PLAYER_WIDTH } from '../block-player/block-player.styles'

const CONTAINERS_HEIGHT = 14 * Device.tableScale
let left = (Device.screenWidth / 2) + (PLAYER_WIDTH / 2)
if (Device.model === 'iPhone 7')
  left -= 16

export const styles = StyleSheet.create({

  HandStrengthInput: {
    color: colors.palette.whiteFF,
    fontFamily: fonts.regular,
    fontSize: 8 * Device.tableScale,
    lineHeight: 9 * Device.tableScale,
    height: CONTAINERS_HEIGHT,
    includeFontPadding: false,
    opacity: 0,
    position: 'absolute',
    bottom: 20 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.HAND_STRENGTH,
    left,
    marginLeft: 4 * Device.tableScale,
    paddingHorizontal: 8 * Device.tableScale,
    borderRadius: 100,
    backgroundColor: colors.palette.black35,
  } as TextStyle

})
