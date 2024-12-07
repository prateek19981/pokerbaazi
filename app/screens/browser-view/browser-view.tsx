import React, { useEffect, useRef, useState } from 'react'
import { KeyboardAvoidingView, Linking, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import ProgressWebView from 'react-native-progress-webview'
import { WebView as RNWebView } from 'react-native-webview'
import tinycolor from 'tinycolor2'

import { CustomTouchableOpacity, Icon, LoadProgress, ScreenHeader, StatusBar } from '@components'
import { deeplinkNavigate, Device, parseBool, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { Logger } from '@services'
import { useStores } from '@models'
import { config } from '@config'
import { MESSAGE_TYPE } from '@constants'

import { makeStyles } from './browser-view.styles'

interface BrowserViewProps {
  route?: any
}

export const BrowserView: React.FunctionComponent<BrowserViewProps> = ({ route }) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const webViewRef = useRef<RNWebView>(null)
  const [isLoading, setLoading] = useState(true)

  const {
    uri,
    method = 'GET',
    headers,
    body,
    title,
    showHeader = true,
    headerColor = colors.headerColor,
    backgroundColor = colors.screenBackgroundColorHigh,
    onNavigationStateChange,
    injectedJavaScript = '',
    avoidKeyboard = false,
    showCross = false,
    onBackButtonPress,
    goBackRoute,
    goBackRouteParams
  } = route.params || {}

  const ContainerView = avoidKeyboard ? KeyboardAvoidingView : View

  const isDarkBg = tinycolor(headerColor).getBrightness() <= 128

  const handleBrowserMessage = async ({ nativeEvent: { data: message } }) => {
    try {
      const params: DeeplinkNavigationDataType = JSON.parse(message)

      if (params.type === MESSAGE_TYPE.VIDEO_EXIT_FULLSCREEN) {
        navigation.goBack()
      } else if (params.type === MESSAGE_TYPE.GA_EVENT) {
        if (params.eventName) {
          trackCustomEventFirebase(params.eventName, store.AuthStore, params.eventParams || {})
        }
      } else if (params.type === MESSAGE_TYPE.CT_EVENT) {
        if (params.eventName) {
          trackEventCleverTap(params.eventName, store.AuthStore, params.eventParams || {})
        }
      }
      store.AudioPlayerStore.setForcePause(params.videoIsPlaying)

      if (params.redirectionType) {
        deeplinkNavigate(params)
      }

    } catch (error) {
      Logger.error(`Error in handling webview post message: ${error}`, error)
    }
  }

  const onHeaderBackPress = () => {
    if (onBackButtonPress) {
      onBackButtonPress()
    } else if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  useEffect(() => {

    if (uri === config.HOW_TO_PLAY_POKER) {
      trackEventCleverTap(TRACK_EVENTS.HOW_PLAY_POKER_CLICKED, store.AuthStore)
    }
    return () => {
      store.AudioPlayerStore.setForcePause(false)
    }
  }, [])

  const CrossIconComponent = () => (
    <CustomTouchableOpacity style={styles.CrossContainer} onPress={navigation.goBack}>
      <Icon name={'header-cross'} size={24} color={isDarkBg ? colors.palette.white : colors.palette.black00}/>
    </CustomTouchableOpacity>
  )

  const onShouldStartLoadHandler = (event) => {
    if (!event || !event.url) return false
    if (event.url.startsWith('http') || event.url.startsWith('www')) {
      return true
    } else {
      Linking.openURL(event.url).catch((error) => {
        Logger.error(`BrowserView:: Failed to open URL: ${JSON.stringify(error)} ${event.url}`, error)
      })
      return false
    }
  }

  return uri ? (
    <ContainerView behavior={'padding'} style={[styles.Container, { backgroundColor }]}>
      {parseBool(showHeader) && (
        <ScreenHeader
          title={title}
          showBackButton={!showCross}
          onBackButtonPress={onHeaderBackPress}
          containerStyle={{ backgroundColor: headerColor }}
          backButtonColor={isDarkBg ? colors.palette.white : colors.palette.black00}
          titleColor={isDarkBg ? colors.palette.white : colors.palette.black00}
          rightComponent={showCross ? <CrossIconComponent/> : undefined}
        />
      )}
      <StatusBar barStyle={isDarkBg ? 'light-content' : 'dark-content'} translucent={true}/>
      <View style={[styles.WebViewContainer, { backgroundColor }]}>
        <ProgressWebView
          ref={webViewRef}
          source={{ uri, method, headers, body }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          onNavigationStateChange={onNavigationStateChange}
          onShouldStartLoadWithRequest={onShouldStartLoadHandler}
          injectedJavaScript={injectedJavaScript}
          originWhitelist={['*']}
          onMessage={handleBrowserMessage}
          style={[styles.WebView, { backgroundColor }]}
          androidLayerType={'hardware'}
          onLoadEnd={() => setLoading(false) }
          onLoadError={() => setLoading(false) }
          allowsFullscreenVideo={true}
          // For media autoplay
          mediaPlaybackRequiresUserAction={Device.isAndroid ? false : undefined}
          webviewDebuggingEnabled={!Device.isRelease}
          allowsInlineMediaPlayback={true}
          renderLoading={() => null}
        />
        {
          isLoading
            ? (
              <LoadProgress visible={true} containerStyle={[styles.BrowserView, { backgroundColor }]}/>
            )
            : null
        }
      </View>
    </ContainerView>
  ) : null
}
