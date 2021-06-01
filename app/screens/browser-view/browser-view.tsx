import * as React from 'react'
import { useEffect } from 'react'
import { KeyboardAvoidingView, LogBox, View } from 'react-native'
import ProgressWebView from 'react-native-progress-webview'
import { useNavigation } from '@react-navigation/native'
import { ScreenHeader, StatusBar } from '../../components'
import { styles } from './browser-view.styles'
import { colors } from '@theme'
import tinycolor from 'tinycolor2'
import { deeplinkNavigate } from '@utils'
import { Sentry } from '@services'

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
    headerColor = colors.palette.blue04,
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

  const navigation = useNavigation()

  const ContainerCmp = avoidKeyboard ? KeyboardAvoidingView : View
  let isDarkBg = true
  if (tinycolor(headerColor).getBrightness() > 128)
    isDarkBg = false

  const handleBrowserMessage = (message) => {
    try {
      deeplinkNavigate(navigation, JSON.parse(message), true).then(() => {})
    } catch (error) {
      Sentry.log(`Error in handling webview post message: ${error}`)
    }
  }

  return uri ? (
    <ContainerCmp behavior={'padding'} style={styles.Container}>
      {!!showHeader && (
        <ScreenHeader
          title={title}
          onBackButtonPress={onBackButtonPress}
          containerStyle={{ backgroundColor: headerColor }}
          backButtonColor={isDarkBg ? colors.palette.white : colors.palette.black00}
          titleColor={isDarkBg ? colors.palette.white : colors.palette.black00}
        />
      )}
      <StatusBar barStyle={isDarkBg ? 'light-content' : 'dark-content'} translucent={true}/>
      <ProgressWebView
        source={{ uri, method, headers, body }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        onNavigationStateChange={onNavigationStateChange}
        injectedJavaScript={injectedJavaScript}
        originWhitelist={['*']}
        onMessage={event => {
          const { data } = event.nativeEvent
          handleBrowserMessage(data)
        }}
      />
    </ContainerCmp>
  ) : null
}
