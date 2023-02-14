import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow
  },

  WebViewContainer: {
    flex: 1
  } as ViewStyle,

  WebView: {
    opacity: 0.99
  },

  BrowserView: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.screenBackgroundColorLow,
  }
})
