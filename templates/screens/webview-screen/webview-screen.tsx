import * as React from 'react'
import WebView from 'react-native-webview'
import { WebviewScreenProps } from './webview-screen.props'

export const WebviewScreen: React.FunctionComponent<WebviewScreenProps> = ((props) => {
  const { uri } = props.route.params
  return (
    <WebView
      source={{ uri: uri }}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      startInLoadingState={true}
    />
  )
})
