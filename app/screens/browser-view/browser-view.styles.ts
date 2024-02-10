import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  WebViewContainer: {
    flex: 1
  } as ViewStyle,

  WebView: {
    opacity: 0.99,
    minHeight: 1
  } as ViewStyle,

  BrowserView: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  CrossContainer: {
    paddingHorizontal: 5
  } as ViewStyle

})
