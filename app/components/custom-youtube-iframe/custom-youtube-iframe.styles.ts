import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  WebView: {
    opacity: 0.99
  } as ViewStyle,

  WebViewContent: {
    height: Device.screenHeight,
    flex: 0
  } as ViewStyle
})
