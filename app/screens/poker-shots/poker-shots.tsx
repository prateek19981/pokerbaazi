import React, { useEffect, useMemo, useRef } from 'react'
import { View } from 'react-native'
import WebView from 'react-native-webview'
import { observer } from 'mobx-react-lite'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { config } from '@config'
import { ApiService, ErrorHandler, getNewFirebaseToken, Logger } from '@services'
import { Device, getAppInstanceId, deeplinkNavigate, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './poker-shots.styles'
import { AppNavigator as PokerShotAppNavigator } from '@baazi-games/poker-shots/app/navigation/app-navigator'
import { AppConfig } from '@baazi-games/poker-shots/app/services'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { MESSAGE_TYPE } from '@constants'

interface PokerShotsProps {
  route?: {
    params: {
      screenName?: string
    }
  }
}

export const PokerShots = observer((props: PokerShotsProps) => {
  const store = useStores()
  const navigation = useNavigation()

  const { enabledV2 = false } = store.AppStaticConfigStore.pokershotConfig ?? {}

  const { screenName = '' } = props.route?.params || {}

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const webViewRef = useRef(null)
  const isLoaded = useSharedValue(0, true)

  const uri = config.POKER_SHOTS_URL.replace('__SCREEN__', screenName)
    .replace('__USER_ID__', store.AuthStore.userId)
    .replace('__AUTH_TOKEN__', ApiService.getInstance().getAuthToken())

  const webViewAnimatedStyle = useAnimatedStyle(() => ({ opacity: isLoaded.value }))

  useFocusEffect(() => {
    store.UserStore.updatePokerShotsLastLogin()
  })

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

  const initializePokerShots = async () => {
    const appInstanceId = await getAppInstanceId()
    store.UserStore.updatePokerShotsLastLogin()
    AppConfig.init({
      initApi: false,
      errorHandler: ErrorHandler,
      commonRequestParams: { app_instance_id: appInstanceId, app_type: Device.appType },
      configType: Device.isProd ? 'prod' : 'qa',
      partnerName: 'PokerBaazi',
      extraConfig: { careerScreenName: 'DrawerMyCareer' }
    })
  }

  useEffect(() => {
    initializePokerShots()
  }, [])

  return useMemo(
    () =>
      !enabledV2 ? (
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
      ) : (
        <View style={styles.Container}>
          <View style={styles.WebView}>
            <PokerShotAppNavigator initPokerStack={false} />
          </View>
        </View>
      ),
    [uri]
  )
})
