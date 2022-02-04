import React, { useEffect } from 'react'
import { KeyboardAvoidingView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import ProgressWebView from 'react-native-progress-webview'
import tinycolor from 'tinycolor2'

import { ScreenHeader, StatusBar } from '@components'
import { Device, deeplinkNavigate, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { colors } from '@theme'
import { Sentry } from '@services'
import { useStores } from '@models'

import { styles } from './browser-view.styles'
import { config } from '@config'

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
    onNavigationStateChange,
    injectedJavaScript = '',
    avoidKeyboard = false,
    onBackButtonPress
  } = route.params || {}
  const store = useStores()

  const parseBool = (value): boolean => {
    if (typeof value === 'string') {
      return value !== 'false'
    }
    return value
  }

  useEffect(() => {
    // LogBox.ignoreLogs([
    //   'Non-serializable values were found in the navigation state'
    // ])

    if (uri === config.HOW_TO_PLAY_POKER) {
      trackEventCleverTap(TRACK_EVENTS.HOW_PLAY_POKER_CLICKED, store.AuthStore)
    }
    return () => {
      store.AudioPlayerStore.setForcePause(false)
    }
  }, [])

  const navigation = useNavigation()

  const ContainerView = avoidKeyboard ? KeyboardAvoidingView : View

  const isDarkBg = tinycolor(headerColor).getBrightness() <= 128

  const handleBrowserMessage = (message) => {
    try {
      const params = JSON.parse(message)

      if ('videoIsPlaying' in params) {
        store.AudioPlayerStore.setForcePause(params.videoIsPlaying)
      }

      if (params.redirectionType) {
        deeplinkNavigate(navigation, params, true).then(() => {})

      }
    } catch (error) {
      Sentry.log(`Error in handling webview post message: ${error}`)
    }
  }

  return uri ? (
    <ContainerView behavior={'padding'} style={styles.Container}>
      {!!parseBool(showHeader) && (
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
        // For media autoplay
        mediaPlaybackRequiresUserAction={Device.isAndroid ? false : undefined}
        // userAgent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/77.0.3865.90 Safari/537.36"
      />
    </ContainerView>
  ) : null
}
