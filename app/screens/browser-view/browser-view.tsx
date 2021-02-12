import * as React from 'react'
import RealWebView from 'react-native-webview'
import { View } from 'react-native'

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
    injectedJavaScript = ''
  } = route.params || {}

  return uri ? (
    <View style={styles.Container}>
      {!!showHeader && (
        <ScreenHeader
          title={title}
        />
      )}
      <StatusBar barStyle={'light-content'} translucent={true}/>
      <RealWebView
        source={{ uri, method, headers, body }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        onNavigationStateChange={onNavigationStateChange}
        injectedJavaScript={injectedJavaScript}
        onMessage={(event) => {}}
      />
    </View>
  ) : null
}
