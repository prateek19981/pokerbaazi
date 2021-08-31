import React, { useEffect, useState } from 'react'
import { KeyboardAvoidingView, LogBox, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import ProgressWebView from 'react-native-progress-webview'

import { CustomSafeAreaView, LottieView, ScreenHeader } from '@components'
import { Device } from '@utils'
import { Sentry } from '@services'
import { useStores } from '@models'

import fantasyGameLoader from './assets/fantasy-game-loading.json'

import { styles } from './fantasy-game-view.styles'

interface FantasyGameViewProps {
  route?: any
}
const screenId = 'FantasyGameView'

export const FantasyGameView: React.FunctionComponent<FantasyGameViewProps> = observer(() => {
  const store = useStores()

  const [loading, setLoading] = useState(true)

  const { gameUrl } = store.FantasyGameStore
  const { personalInformation } = store.UserStore
  const { firstName = '' } = personalInformation

  useEffect(() => {
    (async () => {
      setLoading(true)
      await store.FantasyGameStore.fetchGameUrl(screenId)
    })()
    return () => {
      store.FantasyGameStore.clearGameUrl()
    }
  }, [])

  useEffect(() => {
    LogBox.ignoreLogs([
      'Non-serializable values were found in the navigation state'
    ])
  }, [])

  const navigation = useNavigation()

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
        <LottieView style={styles.FantasyGameLoader} source={fantasyGameLoader} autoPlay loop />
      </View>
    )
  }

  return gameUrl
    ? <KeyboardAvoidingView behavior={'padding'} style={styles.Container}>
      <ScreenHeader leftComponent={<></>} centerComponent={<></>} barStyle={'light-content'} containerStyle={styles.StatusBarContainer} />
      <CustomSafeAreaView style={styles.FantasyWebViewContainer} edges={Device.isIOS ? ['bottom'] : []}>
        <ProgressWebView
          source={{ uri: gameUrl }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          originWhitelist={['*']}
          onMessage={handleBrowserMessage}
          onLoadEnd={() => setLoading(false) }
        />
      </CustomSafeAreaView>
      { loading ? <FantasyGameLoader/> : null}
    </KeyboardAvoidingView>
    : <FantasyGameLoader/>
})
