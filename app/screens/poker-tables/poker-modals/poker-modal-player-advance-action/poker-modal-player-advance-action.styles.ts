import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { actionBottomPlacement, HIDE_ACTION_POSITION } from './../constants'
import { colors, fonts } from '@theme'

const AOF_BUTTON_WIDTH = 128

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: Device.screenWidth,
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ADVANCE_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 5,
    transform: [{ translateY: HIDE_ACTION_POSITION }]
  },

  ButtonContainer: {
    alignItems: 'center',
    flexDirection: 'row',
  },

  AOFButtonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AOFCheckbox: {
    maxWidth: 150
  } as ViewStyle,

  ButtonCommon: {
    flex: 1,
    marginHorizontal: 5 * Device.tableScale,
  },

  ButtonFastFold: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.redAE3,
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center'
  },

  AofContainer: {
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    display: 'flex',
    pointerEvents: 'auto',
    position: 'absolute'
  },

  AofSubContainer: {
    flex: 1,
    width: AOF_BUTTON_WIDTH,
    height: 48,
  } as ViewStyle,

  ButtonCommonAof: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    bottom: 0,
  },

  ButtonAofFold: {

  },

  ButtonAofAllin: {

  },
})
