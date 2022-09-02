import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { actionBottomPlacement } from './../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { ImageStyle } from 'react-native-fast-image'

const CONTAINER_PADDING_H = 10 * Device.tableScale
const AOF_BUTTON_WIDTH = 128
export const AOF_BUTTON_TRANSLATE_Y = 10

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

  ButtonCommon: {
    flex: 1,
    marginHorizontal: 5 * Device.tableScale,
  },

  ButtonFold: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.redAE3,
  } as ViewStyle,

  ButtonCall: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.green4E,
  } as ViewStyle,

  ButtonRaise: {
    flex: 1,
    borderRadius: 4,
    backgroundColor: colors.palette.orange15,
  } as ViewStyle,

  ButtonRaiseCommon: {
    backgroundColor: colors.palette.green4E,
  },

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
