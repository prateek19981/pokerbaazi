import { colors } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { actionBottomPlacement, HIDE_ACTION_POSITION } from './../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const CONTAINER_PADDING_H = 10 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    position: 'absolute',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: CONTAINER_PADDING_H,
    transform: [{ translateY: HIDE_ACTION_POSITION }]
  },

  AofContainer: {
    position: 'absolute',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    pointerEvents: 'auto',
    transform: [{ translateY: HIDE_ACTION_POSITION }]
  },

  ButtonFold: {
    backgroundColor: colors.palette.redAE3,
  } as ViewStyle,

  ButtonCall: {
    backgroundColor: colors.palette.green4E,
  } as ViewStyle,

  ButtonRaise: {
    backgroundColor: colors.palette.orange15,
  } as ViewStyle,

  ButtonAofFold: {

  },

  ButtonAofAllin: {

  },
})
