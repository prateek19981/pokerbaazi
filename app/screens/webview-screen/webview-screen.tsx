import * as React from 'react'
import WebView from 'react-native-webview'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

interface WebviewScreenProps {
  route?: any
}

const headerShown = true

export const WebviewScreen: React.FunctionComponent<WebviewScreenProps> = ({ route }) => {
  const navigation = useNavigation()
  const { uri, title } = route.params
  navigation.setOptions({
    headerStyle: {
      backgroundColor: '#041B67',
      fontSize: 12,
    },
    headerTintColor: '#FFF',
    headerShown,
    headerTitle: title || '',
  })
  return (
    <WebView
      source={{ uri: uri }}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      startInLoadingState={true}
    />
  )
}
