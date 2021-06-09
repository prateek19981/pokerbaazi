import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({

  // AddOnButtonContainer: {
  //   display: 'flex',
  //   position: 'absolute',
  //   bottom: 0,
  //   alignItems: 'center',
  //   alignSelf: 'center',
  //   justifyContent: 'center',
  //   zIndex: 11,
  //   paddingBottom: Device.insetBottom + 16
  // } as ViewStyle,

  AddOnButton: {
    display: 'none',
    position: 'relative',
    bottom: 0,
    zIndex: Z_INDEX_MODALS.ADD_ON_ACTION,
    backgroundColor: colors.palette.green4E,
    height: 35,
    width: 115,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: Device.insetBottom + 16,
  } as ViewStyle,

  AddOnButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle,

})
