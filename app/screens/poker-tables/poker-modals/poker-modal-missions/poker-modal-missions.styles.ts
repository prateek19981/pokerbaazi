import { StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  ModalContainerStyle: {
    backgroundColor: colors.transparent,
    width: 277,
    height: 131,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Modal: {
    zIndex: 19,
    marginLeft: 55,
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 5,
  } as ViewStyle,

  AllInModal: {
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 55,
  } as ViewStyle,
})
