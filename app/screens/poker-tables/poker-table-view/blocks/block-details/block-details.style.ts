import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const PLAYER_WIDTH = 62 * Device.tableScale
export const DETAILS_OPACITY = 0.35

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: 148 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: Z_INDEX_BLOCKS.DETAILS
  } as ViewStyle,

  BackgroundContainer: {
    position: 'absolute',
    top: 110 * Device.tableScale,
    height: PLAYER_WIDTH * 2.9,
    width: PLAYER_WIDTH * 2.9
  },

  TableName: {
    color: colors.palette.whiteFF,
    marginRight: 8 * Device.tableScale,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    opacity: DETAILS_OPACITY,
    marginVertical: 2 * Device.tableScale
  } as TextStyle,

  BombPotText: {
    color: colors.palette.whiteFF,
    marginRight: 8 * Device.tableScale,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    marginVertical: 2 * Device.tableScale,
    opacity: DETAILS_OPACITY,
  } as TextStyle

})
