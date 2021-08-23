import * as React from 'react'
import { useEffect, useState } from 'react'
import { KeyboardAvoidingView, LogBox, View } from 'react-native'
import ProgressWebView from 'react-native-progress-webview'
import { useNavigation } from '@react-navigation/native'
import { CustomSafeAreaView, LottieView, StatusBar } from '@components'
import { styles } from './fantasy-game-view.styles'
import { deeplinkNavigate, Device } from '@utils'
import { Sentry } from '@services'
import { useStores } from '@models'
import fantasyGameLoader from './assets/fantasy-game-loading.json'

interface FantasyGameViewProps {
  route?: any
}

export const FantasyGameView: React.FunctionComponent<FantasyGameViewProps> = ({ route }) => {
  const rootStore = useStores()
  const { FantasyGameStore: { getGameUrl } } = rootStore
  const [uri, setUri] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    (async () => {
      setLoading(true)
      const gameUrl = await getGameUrl()
      setUri(gameUrl)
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
      deeplinkNavigate(navigation, JSON.parse(message), true).then(() => {})
    } catch (error) {
      Sentry.log(`Error in handling webview post message: ${error}`)
    }
  }

  return uri ? (
    <KeyboardAvoidingView behavior={'padding'} style={styles.Container}>
      <CustomSafeAreaView style={styles.StatusBarContainer} edges={Device.isIOS ? ['top'] : []}>
        <StatusBar barStyle='light-content'/>
      </CustomSafeAreaView>
      <CustomSafeAreaView style={styles.FantasyWebViewContainer} edges={Device.isIOS ? ['bottom'] : []}>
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
      </CustomSafeAreaView>
      { loading && <View style={styles.Loader}>
        <LottieView style={styles.FantasyGameLoader} source={fantasyGameLoader} autoPlay loop />
      </View>}
    </KeyboardAvoidingView>
  ) : null
}
