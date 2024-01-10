import * as React from 'react'
import { memo, useCallback, useEffect } from 'react'
import { KeyboardAvoidingView, View } from 'react-native'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomLottieView, StatusBar } from '@components'
import { styles } from './poker-puzzle.styles'
import { deeplinkNavigate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { config } from '@config'
import { PokerRushEvents, useInitPokerPuzzle } from '@baazi-games/poker-rush'
import { PokerPuzzleProps } from './poker-puzzle.props'
import { Lotties } from '@assets'

const PokerPuzzleComp: React.FunctionComponent<PokerPuzzleProps> = observer((props: PokerPuzzleProps) => {
  const store = useStores()
  const { setConfig } = useInitPokerPuzzle()
  const startTutorial = props.route.params?.startTutorial || false
  const navigation = useNavigation()
  const { pokerRushConfig } = store.AppStaticConfigStore
  const drawerItems = pokerRushConfig?.sideDrawerConfig || []

  const onEvent = (event, data) => {
    // Handle other events here
    switch (event) {
      case PokerRushEvents.ADD_CASH:
        navigation.navigate('CashierAddCash', { goBackRoute: 'PokerPuzzle' })
        break
      case PokerRushEvents.REDIRECTION:
        deeplinkNavigate(navigation, data, store)
        break
      case PokerRushEvents.EXIT:
        navigation.navigate('Home')
        break
      default:
        break
    }
  }

  useFocusEffect(
    useCallback(() => {
      trackEventCleverTap(TRACK_EVENTS.SCREEN_VIEWED, store.AuthStore, { screen_name: 'PokerPuzzle' }).then(() => {})
    }, []),
  )

  const authorizePokerRush = async () => {
    const sessionInfo = await store.PokerPuzzleAuthStore.connect()
    if (sessionInfo) {
      if (startTutorial) {
        sessionInfo.isNew = true
      }
      await setConfig({ ...sessionInfo, baseUrl: config.POKER_PUZZLE_BASE_URL, onEvent, drawerItems })
      navigation.dispatch(StackActions.replace("PokerPuzzleGame", { sessionInfo }))
    } else {
      navigation.goBack()
    }
  }

  useEffect(() => {
    authorizePokerRush()
  }, [])

  return (
    <KeyboardAvoidingView behavior={'padding'} style={styles.Container}>
      <StatusBar barStyle='light-content' translucent={true}/>
      <View style={styles.Loader}>
        <CustomLottieView style={styles.RushLoader} source={Lotties.CoinRupee} autoPlay loop />
      </View>
    </KeyboardAvoidingView>
  )
})

export const PokerPuzzle = memo(PokerPuzzleComp)
