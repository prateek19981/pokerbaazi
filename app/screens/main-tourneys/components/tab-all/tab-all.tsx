import * as React from 'react'
import { useEffect, useState } from 'react'
import { InteractionManager, Vibration, View } from 'react-native'

import { styles } from '../../main-tourneys.styles'

import { MainTourneysList } from '../../components/list/list'

import { InternetError } from '../../../../components/internet-error/internet-error'
import { LoadProgress } from '../../../../components/load-progress/load-progress'

import NetInfo from '@react-native-community/netinfo'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../../../models'

export interface LobbyExploreScreenProps {
  navigation: any
}

export const TabAll: React.FunctionComponent<LobbyExploreScreenProps> = observer((props) => {
  const isFocused = useIsFocused()
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
  const [loader, setLoader] = useState(false)
  const [pullToRefresh, setPullToRefresh] = useState(false)
  const store = useStores()
  const tourney = store.TourneyStore.tourney
  const { isLoading, filterDetails, list, filteredList, fetch, isTimeoutError } = tourney

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      NetInfo.fetch().then(state => {
        setInternetConnectionStatus(!state.isConnected)
      })
      setTimeout(() => {
        setLoader(false)
      }, 1000)
      const unsubscribe = props.navigation.addListener('tabPress', e => {
        Vibration.vibrate(200)
      })
      return unsubscribe
    })
    return () => task.cancel()
  }, [])

  // const getConnectionStatus = () => {
  //   NetInfo.fetch().then(state => {
  //     setInternetConnectionStatus(!state.isConnected)
  //   })
  // }
  return (
    <View style={styles.ContentContainer}>
      {isTimeoutError ? (
        <InternetError connectionStatus={() => {}}/>
      ) : (isLoading && !pullToRefresh) ? (
        <LoadProgress visible={loader}/>
      ) : (
        <MainTourneysList
          tourneyList={filteredList}
          getTourneyList={fetch}
          setPullToRefresh={setPullToRefresh}
          pullToRefresh={pullToRefresh}
        />
      )}
    </View>
  )
})
