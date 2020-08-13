import * as React from 'react'
import WebView from 'react-native-webview'
import { View, StatusBar } from 'react-native'

import { ScreenHeader } from '../../components'
import { colors } from '../../theme'
import { styles } from './webview-screen.styles'

interface WebViewScreenProps {
  route?: any
}

export const WebViewScreen: React.FunctionComponent<WebViewScreenProps> = ({ route }) => {
  const { uri, title, showHeader = true } = route.params

  return (
    <View style={styles.Container}>
      {!!showHeader && (
        <ScreenHeader
          title={title}
        />
      )}
      <StatusBar
        barStyle="light-content"
        translucent={false}
        backgroundColor={colors.palette.blue04}
      />
      <WebView
        source={{ uri: uri }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
      />
    </View>
  )
}
