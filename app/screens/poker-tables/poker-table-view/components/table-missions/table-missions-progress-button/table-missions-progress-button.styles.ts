import { StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 60,
    height: 40,
    width: 40,
    left: 10,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.blueE1E,
    zIndex: 2
  } as ViewStyle,

  AllInContainer: {
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 110,
  },

  Button: { marginLeft: 3 } as ViewStyle,

  CircularProgress: {
    height: 40,
    width: 40,
    position: 'absolute'
  } as ViewStyle,

  MainContainer: {
    zIndex: 10
  } as ViewStyle
})
