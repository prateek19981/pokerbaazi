import React, { useEffect, useState } from 'react'
import { KeyboardAvoidingView, LogBox, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import ProgressWebView from 'react-native-progress-webview'

import { CustomSafeAreaView, LottieView, StatusBar } from '@components'
import { Device } from '@utils'
import { Sentry } from '@services'
import { useStores } from '@models'

import fantasyGameLoader from './assets/fantasy-game-loading.json'

import { styles } from './fantasy-game-view.styles'

interface FantasyGameViewProps {
  route?: any
}
const screenId = 'FantasyGameView'

export const FantasyGameView: React.FunctionComponent<FantasyGameViewProps> = () => {
  const store = useStores()

  const [loading, setLoading] = useState(false)

  const { gameUrl } = store.FantasyGameStore
  const { personalInformation } = store.UserStore
  const { firstName = '' } = personalInformation

  useEffect(() => {
    (async () => {
      setLoading(true)
      await store.FantasyGameStore.fetchGameUrl(screenId)
    })()
  }, [])

  useEffect(() => {
    LogBox.ignoreLogs([
      'Non-serializable values were found in the navigation state'
    ])
  }, [])

  const navigation = useNavigation()

  const handleBrowserMessage = (message) => {
    try {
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

  return gameUrl ? (
    <KeyboardAvoidingView behavior={'padding'} style={styles.Container}>
      <CustomSafeAreaView style={[styles.StatusBarContainer, Device.isAndroid && { paddingTop: StatusBar.currentHeight }]} edges={['top']}>
        <StatusBar barStyle='light-content'/>
      </CustomSafeAreaView>
      <CustomSafeAreaView style={styles.FantasyWebViewContainer} edges={Device.isIOS ? ['bottom'] : []}>
        <ProgressWebView
          source={{ gameUrl }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          originWhitelist={['*']}
          onMessage={event => {
            const { data } = event.nativeEvent
            handleBrowserMessage(data)
          }}
          onLoadEnd={() => { setLoading(false) }}
        />
      </CustomSafeAreaView>
      { loading && <View style={styles.Loader}>
        <LottieView style={styles.FantasyGameLoader} source={fantasyGameLoader} autoPlay loop />
      </View>}
    </KeyboardAvoidingView>
  ) : <View style={styles.Loader}>
    <LottieView style={styles.FantasyGameLoader} source={fantasyGameLoader} autoPlay loop />
  </View>
}
