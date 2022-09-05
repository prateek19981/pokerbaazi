import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { actionBottomPlacement } from './../constants'
import { colors, fonts } from '@theme'
import { ImageStyle } from 'react-native-fast-image'

const AOF_BUTTON_WIDTH = 128
export const AOF_BUTTON_TRANSLATE_Y = 10

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: Device.screenWidth,
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ADVANCE_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 5,
  },

  ButtonContainer: {
    alignItems: 'center',
    flexDirection: 'row',
  },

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

  ButtonCommonAofShadow: {
    height: 8,
    transform: [{ translateY: AOF_BUTTON_TRANSLATE_Y }]
  } as ImageStyle,

  ButtonAofFold: {

  },

  ButtonAofAllin: {

  },
})
