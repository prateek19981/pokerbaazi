import React, { useMemo, useRef } from 'react'
import { View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'
import WebView from 'react-native-webview'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { config } from '@config'
import { ApiService, getNewFirebaseToken, Logger } from '@services'
import { deeplinkNavigate, Device, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { MESSAGE_TYPE } from '@constants'

import { makeStyles } from './poker-shots.styles'

interface PokerShotsProps {
  route?: ObjectType
}

export const PokerShots = observer((props: PokerShotsProps) => {
  const store = useStores()
  const navigation = useNavigation()

  const { screenName = '' } = props.route.params || {}

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const webViewRef = useRef(null)
  const isLoaded = useSharedValue(0, true)

  const uri = config.POKER_SHOTS_URL
    .replace('__SCREEN__', screenName)
    .replace('__USER_ID__', store.AuthStore.userId)
    .replace('__AUTH_TOKEN__', ApiService.getInstance().getAuthToken())

  const webViewAnimatedStyle = useAnimatedStyle(() => ({ opacity: isLoaded.value }))

  const handleBrowserMessage = async ({ nativeEvent: { data: message } }) => {
    try {
      const params: DeeplinkNavigationDataType = JSON.parse(message)
      if (params.type === MESSAGE_TYPE.GO_BACK) {
        if (webViewRef.current?.canGoBack) {
          webViewRef.current.goBack()
        } else {
          navigation.goBack()
        }
      } else if (params.type === MESSAGE_TYPE.GA_EVENT) {
        if (params.eventName) {
          trackCustomEventFirebase(params.eventName, store.AuthStore, params.eventParams || {})
        }
      } else if (params.type === MESSAGE_TYPE.CT_EVENT) {
        if (params.eventName) {
          trackEventCleverTap(params.eventName, store.AuthStore, params.eventParams || {})
        }
      } else if (params.type === MESSAGE_TYPE.REFRESH_TOKEN) {
        const authToken = await getNewFirebaseToken()
        webViewRef.current?.postMessage(JSON.stringify({ authToken }))
      }
      store.AudioPlayerStore.setForcePause(params.videoIsPlaying)

      if (params.redirectionType) {
        deeplinkNavigate(params)
      }
    } catch (error) {
      Logger.error(`Error in handling webview post message: ${error}`, error)
    }
  }

  const onLoadingFinished = useRef(() => {
    isLoaded.value = withTiming(1, { duration: 1000 })
  }).current

  useFocusEffect(() => {
    store.UserStore.updatePokerShotsLastLogin()
  })

  return useMemo(() => (
    <View style={styles.Container}>
      <View style={styles.Header} />
      <Animated.View style={[styles.WebViewContainer, webViewAnimatedStyle]}>
        <WebView
          ref={webViewRef}
          source={{ uri, method: 'GET' }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          originWhitelist={['*']}
          onMessage={handleBrowserMessage}
          style={styles.WebView}
          androidLayerType={'hardware'}
          onLoadEnd={onLoadingFinished}
          onLoadError={onLoadingFinished}
          allowsFullscreenVideo={true}
          // For media autoplay
          mediaPlaybackRequiresUserAction={Device.isAndroid ? false : undefined}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          textInteractionEnabled={false}
          webviewDebuggingEnabled={!Device.isRelease}
        />
      </Animated.View>
    </View>
  ), [uri])
})
