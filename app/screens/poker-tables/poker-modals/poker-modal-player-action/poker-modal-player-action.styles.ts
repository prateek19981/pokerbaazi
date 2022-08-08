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

  AofContainer: {
    display: 'none',
    width: Device.screenWidth,
    position: 'relative',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 10 * Device.tableScale,
  },

  AofSubContainer: {
    flex: 1,
  } as ViewStyle,

  ButtonCommonAof: {
    flex: 1,
    marginHorizontal: 10 * Device.tableScale,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    height: 50,
    borderRadius: 10,
    backgroundColor: colors.palette.redA8,
    borderWidth: 2,
    borderColor: colors.palette.white,
    shadowColor: colors.palette.white,
    shadowOffset: {
      width: 5,
      height: 5,
    },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  } as ViewStyle,

  ButtonAofFold: {
    backgroundColor: colors.palette.redAE3,
    borderColor: colors.palette.redCCC,
    shadowColor: colors.palette.redCCC,
  } as ViewStyle,

  ButtonAofAllin: {
    backgroundColor: colors.palette.green04,
    borderColor: colors.palette.greenBB,
    shadowColor: colors.palette.greenBB,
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
