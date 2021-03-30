import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  TabSceneContainerStyle: {
    backgroundColor: colors.palette.black1A,
  },

  TableTopMenuButtonMenu: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight * Device.tableScale) : Device.insetTop,
    left: 10 * Device.tableScale,
    zIndex: 1,
  },

  TableTopMenuButtonStat: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight * Device.tableScale) : Device.insetTop,
    right: 10 * Device.tableScale,
    zIndex: 1,
  },

  TableBackground: {
    width: Device.tableWidth,
    height: Device.tableHeight,
    marginTop: Device.tableShift,
  } as ImageStyle,

})
