import * as React from 'react'
import WebView from 'react-native-webview'
import { useNavigation } from '@react-navigation/native'
import { colors } from '../../theme'

interface WebViewScreenProps {
  route?: any
}

const headerShown = true

export const WebViewScreen: React.FunctionComponent<WebViewScreenProps> = ({ route }) => {
  const navigation = useNavigation()
  const { uri, title } = route.params
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: colors.palette.blue04,
        fontSize: 12,
      },
      headerTintColor: colors.palette.white,
      headerShown,
      headerTitle: title,
    })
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
