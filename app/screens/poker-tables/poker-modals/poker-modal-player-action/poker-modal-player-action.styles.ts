import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { actionBottomPlacement } from './../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { ImageStyle } from 'react-native-fast-image'

const CONTAINER_PADDING_H = 10 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    display: 'none',
    width: Device.screenWidth,
    position: 'relative',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: CONTAINER_PADDING_H,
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

  AofContainer: {
    display: 'none',
    position: 'relative',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    pointerEvents: 'auto',
  },

  ButtonAofFold: {

  },

  ButtonAofAllin: {

  },
})
