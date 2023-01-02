import React, { useEffect, useRef, useState } from 'react'
import { Alert, BackHandler, KeyboardAvoidingView, LogBox, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import ProgressWebView from 'react-native-progress-webview'

import { CustomSafeAreaView, CustomText, CustomLottieView, ScreenHeader, CustomKeyboardAvoidingView } from '@components'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Sentry } from '@services'
import { useStores } from '@models'

import fantasyGameLoader from './assets/fantasy-game-loading.json'

import { styles } from './fantasy-game-view.styles'
import { translate } from '@translate'

interface FantasyGameViewProps {
  route?: any
}
const screenId = 'FantasyGameView'

export const FantasyGameView: React.FunctionComponent<FantasyGameViewProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const webViewRef = useRef(null)
  const webviewCanGoBack = useRef(false)
  const [loading, setLoading] = useState(true)

  const { gameUrl } = store.FantasyGameStore
  const { personalInformation } = store.UserStore
  const { firstName = '' } = personalInformation

  const onHardwareBackPress = () => {
    if (webviewCanGoBack.current) {
      const { goBack = () => {} } = webViewRef.current || {}
      goBack && goBack()
    } else {
      Alert.alert("Hold on!", translate('commonMessages.exitFantasyCricket'), [
        {
          text: "Cancel",
          onPress: () => null,
          style: "cancel"
        },
        { text: "YES", onPress: () => navigation.goBack() }
      ])
    }
    return true
  }

  useEffect(() => {
    (async () => {
      BackHandler.addEventListener('hardwareBackPress', onHardwareBackPress)
      trackEventCleverTap(TRACK_EVENTS.FANTASY_CLICK, store.AuthStore)
      setLoading(true)
      const success = await store.FantasyGameStore.fetchGameUrl(screenId)
      if (!success) navigation?.goBack?.()
    })()
    return () => {
      store.FantasyGameStore.clearGameUrl()
      BackHandler.removeEventListener('hardwareBackPress', onHardwareBackPress)
    }
  }, [])

  useEffect(() => {
    LogBox.ignoreLogs([
      'Non-serializable values were found in the navigation state'
    ])
  }, [])

  const onNavigationChange = (newNavState) => {
    const { canGoBack = false } = newNavState
    webviewCanGoBack.current = canGoBack
  }

  const handleBrowserMessage = (event) => {
    try {
      const message = event.nativeEvent.data

      const fantasyMessage = message.split("#")[0]
      const extraParam = message.split("#")[1] ? message.split("#")[1] : ''
      if (fantasyMessage) {
        switch (fantasyMessage) {
          case 'bbExitApp':
            navigation.goBack()
            break
          case 'bbAddMoney':
            if (firstName && firstName !== 'none') {
              navigation.navigate('CashierAddCash', { amount: extraParam || '50' })
            } else {
              navigation.navigate('CashierAddName')
            }
            break
          case 'bbFreeLeagueJoined':
            // CleverTap Event
            break
          case 'bbPaidLeagueJoined':
            // CleverTap Event
            break
          case 'bbCreateTeamInitiated':
            // CleverTap Event
            break
          case 'bbCreateTeamComplete':
            // CleverTap Event
            break
          case 'bbLeagueJoinedSuccessfully':
            // CleverTap Event
            break
          default:
            break
        }
      }
    } catch (error) {
      Sentry.log(`Error in handling webview post message: ${error}`)
    }
  }

  const FantasyGameLoader = () => {
    return (
      <View style={styles.Loader}>
        <CustomLottieView style={styles.FantasyGameLoader} source={fantasyGameLoader} autoPlay loop />
        <CustomText style={styles.FantasyGameLoaderText}>Loading Fantasy Cricket...</CustomText>
      </View>
    )
  }

  return gameUrl
    ? <CustomKeyboardAvoidingView behavior={'padding'} style={styles.Container}>
      <ScreenHeader leftComponent={<></>} centerComponent={<></>} barStyle={'light-content'} containerStyle={styles.StatusBarContainer} />
      <CustomSafeAreaView style={styles.FantasyWebViewContainer} edges={Device.isIOS ? ['bottom'] : []}>
        <ProgressWebView
          ref={webViewRef}
          source={{ uri: gameUrl }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          originWhitelist={['*']}
          onMessage={handleBrowserMessage}
          onNavigationStateChange={onNavigationChange}
          onLoadEnd={() => setLoading(false) }
        />
      </CustomSafeAreaView>
      { loading ? <FantasyGameLoader/> : null}
    </CustomKeyboardAvoidingView>
    : <FantasyGameLoader/>
})
