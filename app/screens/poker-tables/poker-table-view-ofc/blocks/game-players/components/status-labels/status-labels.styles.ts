import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view-ofc.config'
import { PLAYER_WIDTH } from '../../game-players.styles'

export const ICON_SIZE = PLAYER_WIDTH * 0.88
export const ICON_MARGINS = (PLAYER_WIDTH - ICON_SIZE) / 2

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
    fontSize: 9.5 * Device.tableScale,
  } as TextStyle,

  Icon: {
    position: 'absolute',
    height: ICON_SIZE,
    width: ICON_SIZE,
    top: ICON_MARGINS
  } as TextStyle,

  ExtraTime: {
    backgroundColor: colors.palette.grey42B,
    color: colors.palette.white,
    borderColor: colors.palette.white,
  } as TextStyle,

  SittingOut: {
    backgroundColor: colors.palette.grey42B,
    color: colors.palette.white,
    borderColor: colors.palette.white,
  } as TextStyle,

  Disconnected: {
    backgroundColor: colors.palette.grey42B,
    color: colors.palette.white,
    borderColor: colors.palette.white,
  } as TextStyle,

  WaitingForReady: {
    backgroundColor: colors.palette.grey42B,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    left: -6 * Device.tableScale,
    width: 75 * Device.tableScale
  } as TextStyle,

  WaitingForRebuy: {
    backgroundColor: colors.palette.grey42B,
    color: colors.palette.white,
    borderColor: colors.palette.white,
    left: -6 * Device.tableScale,
    width: 75 * Device.tableScale
  } as TextStyle,

  Ready: {
    backgroundColor: colors.palette.grey42B,
    color: colors.palette.white,
    borderColor: colors.palette.white,
  } as TextStyle,

})
