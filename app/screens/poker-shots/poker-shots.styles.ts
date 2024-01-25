import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.pokerShotsPrimaryColor,
  } as ViewStyle,

  Header: {
    height: Device.statusBarHeight,
  } as ViewStyle,

  WebViewContainer: {
    flex: 1,
    backgroundColor: colors.pokerShotsPrimaryColor,
  } as ViewStyle,

  WebView: {
    flex: 0,
    opacity: 0.99,
    minHeight: 1,
    height: Device.screenHeight - Device.statusBarHeight - (Device.insetBottom + 44),
    backgroundColor: colors.pokerShotsPrimaryColor,
  } as ViewStyle,
})
