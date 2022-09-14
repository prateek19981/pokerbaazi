import { StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  TableTopMenuButtonMenu: {
    height: 44,
    width: 44,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight * Device.tableScale) : Device.insetTop || 4,
    left: 10,
    zIndex: 1,
  },

  TableTopMenuButtonStat: {
    height: 44,
    width: 44,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight * Device.tableScale) : Device.insetTop || 4,
    right: 10,
    zIndex: 1,
  },

})
