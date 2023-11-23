import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { Device } from '@utils'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { useTheme } from '@theme'
import { makeStyles } from './poker-shots.styles'
import { config } from '@config'
import { ApiService } from '@services'
import { StatusBar, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '../../hand-replayer/utils'
import WebView from 'react-native-webview'

export interface PokerShotsProps {
  navigation: any
}

export const PokerShots: React.FunctionComponent<PokerShotsProps> = observer((props) => {

  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const webViewRef = useRef(null)
  const [isLoading, setLoading] = useState(true)
  const [uri, setUri] = useState<string>(
    config.POKER_SHOTS_URL +
    config.POKER_SHOTS_PARAMS
      ?.replace('__USER_ID__', store.AuthStore.userId)
      ?.replace('__AUTH_TOKEN__', ApiService.getInstance().getAuthToken())
  )
  const isLoadingValue = useSharedValue(1)
  const isFocused = useIsFocused()

  const webViewAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - isLoadingValue.value
    }
  })

  const onLoadingFinished = useRef(() => {
    setLoading(false)
  }).current

  useEffect(() => {
    if (isFocused) {
      setUri(
        config.POKER_SHOTS_URL +
        config.POKER_SHOTS_PARAMS
          ?.replace('__USER_ID__', store.AuthStore.userId)
          ?.replace('__AUTH_TOKEN__', ApiService.getInstance().getAuthToken())
      )
      StatusBar.setHidden(false, 'fade')
      StatusBar.setBarStyle('light-content', false)
    }
  }, [isFocused])

  useEffect(() => {
    if (isLoading) {
      animateTiming(isLoadingValue, 1, { duration: 0 })
    } else {
      animateTiming(isLoadingValue, 0, { duration: 1000 })
    }
  }, [isLoading])

  return (
    <View style={styles.Container}>
      <View style={styles.Header}/>
      <Animated.View style={[styles.WebViewContainer, webViewAnimatedStyle]}>
        <WebView
          ref={webViewRef}
          source={{ uri, method: 'GET' }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          originWhitelist={['*']}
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
        />
      </Animated.View>
    </View>
  )
})
