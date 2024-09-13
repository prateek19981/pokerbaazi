import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const DETAILS_OPACITY = 0.35
const BOMB_POT_HEIGHT = 38 * Device.tableScale
const BOMB_POT_WIDTH = BOMB_POT_HEIGHT * 130 / 174

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: 132 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.DETAILS
  } as ViewStyle,

  BombPotConfigContainer: {
    bottom: 184 * Device.tableScale,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BombPotImage: {
    width: BOMB_POT_WIDTH,
    height: BOMB_POT_HEIGHT
  } as ImageStyle,

  BomPotText: {
    color: colors.palette.black00,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.semibold,
    opacity: 0.25,
    textShadowColor: colors.palette.white70,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4 * Device.tableScale
  } as TextStyle,

  TableName: {
    color: colors.palette.whiteFF,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.semibold,
    opacity: DETAILS_OPACITY,
    marginVertical: 2 * Device.tableScale
  } as TextStyle,

  BombPotText: {
    color: colors.palette.whiteFF,
    marginRight: 8 * Device.tableScale,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    marginVertical: 2 * Device.tableScale,
    opacity: DETAILS_OPACITY
  } as TextStyle

})
