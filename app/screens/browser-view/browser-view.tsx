import * as React from 'react'
import ProgressWebView from 'react-native-progress-webview'
import { View, LogBox, KeyboardAvoidingView } from 'react-native'
import { useEffect } from 'react'

import { StatusBar, ScreenHeader } from '../../components'
import { colors } from '@theme'
import { styles } from './browser-view.styles'

interface BrowserViewProps {
  route?: any
}

export const BrowserView: React.FunctionComponent<BrowserViewProps> = ({ route }) => {
  const {
    uri,
    method = 'GET',
    headers,
    body,
    title,
    showHeader = true,
    onNavigationStateChange = () => {},
    injectedJavaScript = '',
    avoidKeyboard = false,
    onBackButtonPress
  } = route.params || {}

  useEffect(() => {
    LogBox.ignoreLogs([
      'Non-serializable values were found in the navigation state'
    ])
  }, [])

  const ContainerCmp = avoidKeyboard ? KeyboardAvoidingView : View

  return uri ? (
    <ContainerCmp behavior={'padding'} style={styles.Container}>
      {!!showHeader && (
        <ScreenHeader
          title={title}
          onBackButtonPress={onBackButtonPress}
        />
      )}
      <StatusBar barStyle={'light-content'} translucent={true}/>
      <ProgressWebView
        source={{ uri, method, headers, body }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        onNavigationStateChange={onNavigationStateChange}
        injectedJavaScript={injectedJavaScript}
        originWhitelist={['*']}
        onMessage={(event) => {}}
      />
    </ContainerCmp>
  ) : null
}
