import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { actionBottomPlacement } from './../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const BUTTON_MARGIN_H = 10 * Device.tableScale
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
    display: 'none',
    width: Device.screenWidth,
    position: 'relative',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: CONTAINER_PADDING_H,
  },

  AofSubContainer: {
    flex: 1,
  } as ViewStyle,

  ButtonCommonAofFoldBorder: {
    backgroundColor: colors.palette.redCCC,
  } as ViewStyle,

  ButtonCommonAofAllinBorder: {
    backgroundColor: colors.palette.greenBB,
  } as ViewStyle,

  ButtonCommonAof: {
    width: (Device.screenWidth - (2 * CONTAINER_PADDING_H) - (4 * BUTTON_MARGIN_H)) / 2,
    height: 54,
    position: 'absolute',
    bottom: 0,
    marginHorizontal: BUTTON_MARGIN_H,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: colors.palette.redA8,
  } as ViewStyle,

  ButtonAofFold: {
    backgroundColor: colors.palette.redAE3,
    borderColor: colors.palette.redCCC,
    borderWidth: 2,
  } as ViewStyle,

  ButtonAofAllin: {
    backgroundColor: colors.palette.green04,
    borderColor: colors.palette.greenBB,
    borderWidth: 2,
  } as ViewStyle,

  TextCommonAof: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 20,
  } as TextStyle,

  TextAofFold: {

  } as TextStyle,

  TextAofAllin: {

  } as TextStyle,
})
