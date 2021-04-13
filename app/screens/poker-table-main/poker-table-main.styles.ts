import { ImageStyle, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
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
    position: 'absolute',
    width: Device.tableWidth,
    height: Device.tableHeight,
    marginTop: Device.tableShift,
  } as ImageStyle,

  TableContentContainer: {
    color: colors.palette.white,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TableText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
  } as TextStyle,

  TableButton: {
    fontSize: 14,
    fontFamily: fonts.regular,
    borderWidth: 1,
    backgroundColor: colors.palette.transparent,
    borderColor: colors.palette.white,
    padding: 10,
    borderRadius: 5,
    marginTop: 20
  } as ViewStyle,

  TableButtonText: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle

})
