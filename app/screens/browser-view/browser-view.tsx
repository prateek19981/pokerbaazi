import * as React from 'react'
import RealWebView from 'react-native-webview'
import { StatusBar, View } from 'react-native'

import { ScreenHeader } from '../../components'
import { colors } from '@theme'
import { styles } from './browser-view.styles'

interface BrowserViewProps {
  route?: any
}

export const BrowserView: React.FunctionComponent<BrowserViewProps> = ({ route }) => {
  const { uri, title, showHeader = true } = route.params || {}

  return uri ? (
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
      <RealWebView
        source={{ uri }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
      />
    </View>
  ) : null
}
