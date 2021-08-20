import * as React from 'react'
import { useEffect, useState } from 'react'
import { KeyboardAvoidingView, LogBox, View } from 'react-native'
import ProgressWebView from 'react-native-progress-webview'
import { useNavigation } from '@react-navigation/native'
import { LottieView, StatusBar } from '@components'
import { styles } from './fantasy-game-view.styles'
import { deeplinkNavigate } from '@utils'
import { Sentry } from '@services'
import { config } from '@config'
import { useStores } from '@models'
import fantasyGameLoader from './assets/fantasy-game-loading.json'

interface FantasyGameViewProps {
  route?: any
}

export const FantasyGameView: React.FunctionComponent<FantasyGameViewProps> = ({ route }) => {
  const rootStore = useStores()
  const { AuthStore: { sessionId, userId, userNickname: userName, getGameUrl } } = rootStore
  const { gameType } = route.params || {}
  const [uri, setUri] = useState(`${config.GAME_URL}?authToken=${sessionId}&gameType=cashgames&userId=${userId}&userName=${userName}`)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    (async () => {
      setLoading(true)
      const gameUrl = await getGameUrl(gameType)
      setUri(gameUrl)
    })()
  }, [gameType])

  useEffect(() => {
    LogBox.ignoreLogs([
      'Non-serializable values were found in the navigation state'
    ])
  }, [])

  const navigation = useNavigation()

  const handleBrowserMessage = (message) => {
    try {
      deeplinkNavigate(navigation, JSON.parse(message), true).then(() => {})
    } catch (error) {
      Sentry.log(`Error in handling webview post message: ${error}`)
    }
  }

  return uri ? (
    <KeyboardAvoidingView behavior={'padding'} style={styles.Container}>
      <StatusBar barStyle='light-content' translucent={true}/>
      <ProgressWebView
        source={{ uri }}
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
      { loading && <View style={styles.Loader}>
        <LottieView style={styles.FantasyGameLoader} source={fantasyGameLoader} autoPlay loop />
      </View>}
    </KeyboardAvoidingView>
  ) : null
}
