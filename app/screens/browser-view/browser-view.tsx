import React, { useEffect, useState } from 'react'
import { KeyboardAvoidingView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import ProgressWebView from 'react-native-progress-webview'
import tinycolor from 'tinycolor2'

import { CustomTouchableOpacity, Icon, LoadProgress, ScreenHeader, StatusBar } from '@components'
import { deeplinkNavigate, Device, parseBool, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { ErrorHandler } from '@services'
import { useStores } from '@models'
import { config } from '@config'

import { makeStyles } from './browser-view.styles'

interface BrowserViewProps {
  route?: any
}

interface ParamsType {
  type: string
  eventName: string
  redirectionType: string
  eventParams: ObjectType
  videoIsPlaying: boolean
}

const MESSAGE_TYPE = {
  NAVIGATION: 'NAVIGATION',
  GA_EVENT: 'GA_EVENT',
  CT_EVENT: 'CT_EVENT'
}

export const BrowserView: React.FunctionComponent<BrowserViewProps> = ({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    uri,
    method = 'GET',
    headers,
    body,
    title,
    showHeader = true,
    headerColor = colors.headerColor,
    onNavigationStateChange,
    injectedJavaScript = '',
    avoidKeyboard = false,
    showCross = false,
    onBackButtonPress,
    goBackRoute,
    goBackRouteParams
  } = route.params || {}

  const [isLoading, setLoading] = useState(true)
  const store = useStores()

  const navigation = useNavigation()

  const ContainerView = avoidKeyboard ? KeyboardAvoidingView : View

  const isDarkBg = tinycolor(headerColor).getBrightness() <= 128

  const handleBrowserMessage = ({ nativeEvent: { data: message } }) => {
    try {
      const params: ParamsType = JSON.parse(message)

      if (params.type === MESSAGE_TYPE.GA_EVENT) {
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
        deeplinkNavigate(navigation, params, store)
      }

    } catch (error) {
      ErrorHandler.log(`Error in handling webview post message: ${error}`)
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
    if (uri.includes(config.POKER_SHOTS_URL)) {
      store.UserStore.updatePokerShotsLastLogin()
    }
    return () => {
      store.AudioPlayerStore.setForcePause(false)
    }
  }, [])

  const CrossIconComponent = () => {
    return (
    <CustomTouchableOpacity style={styles.CrossContainer} onPress={navigation.goBack}>
      <Icon name={'header-cross'} size={24} color={isDarkBg ? colors.palette.white : colors.palette.black00}/>
    </CustomTouchableOpacity>
    )
  }

  return uri ? (
    <ContainerView behavior={'padding'} style={styles.Container}>
      {!!parseBool(showHeader) && (
        <ScreenHeader
          title={title}
          showBackButton={!showCross}
          onBackButtonPress={onHeaderBackPress}
          containerStyle={{ backgroundColor: headerColor }}
          backButtonColor={isDarkBg ? colors.palette.white : colors.palette.black00}
          titleColor={isDarkBg ? colors.palette.white : colors.palette.black00}
          rightComponent={showCross ? <CrossIconComponent/> : null}
        />
      )}
      <StatusBar barStyle={isDarkBg ? 'light-content' : 'dark-content'} translucent={true}/>
      <View style={styles.WebViewContainer}>
        <ProgressWebView
          source={{ uri, method, headers, body }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          onNavigationStateChange={onNavigationStateChange}
          injectedJavaScript={injectedJavaScript}
          originWhitelist={['*']}
          onMessage={handleBrowserMessage}
          style={styles.WebView}
          androidLayerType={'hardware'}
          onLoadEnd={() => setLoading(false) }
          onLoadError={() => setLoading(false) }
          allowsFullscreenVideo={true}
          // For media autoplay
          mediaPlaybackRequiresUserAction={Device.isAndroid ? false : undefined}
        />
       {
        isLoading ? (
          <LoadProgress visible={true} containerStyle={styles.BrowserView}/>
        ) : null
       }
      </View>
    </ContainerView>
  ) : null
}
