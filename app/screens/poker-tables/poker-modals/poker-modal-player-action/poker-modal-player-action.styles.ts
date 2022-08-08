import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { actionBottomPlacement } from './../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Container: {
    display: 'none',
    width: Device.screenWidth,
    position: 'relative',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 10 * Device.tableScale,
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

  ButtonCommonAof: {
    flex: 1,
    borderRadius: 4,
    height: 60,
    borderWidth: 1,
    borderColor: colors.palette.white,
    marginHorizontal: 5 * Device.tableScale,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonAofFold: {
    backgroundColor: colors.palette.redAE3,
  } as ViewStyle,

  ButtonAofAllin: {
    backgroundColor: colors.palette.green04,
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
