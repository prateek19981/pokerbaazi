import * as React from 'react'
import { useEffect, useState } from 'react'
import { Vibration, View } from 'react-native'

import styles from '../../lobby-tournament.styles'

import { InternetConnectionErrorState, LobbyLoader } from '../../../../components'
import { LobbyTournamentsList } from '../../components'

import { useIsFocused } from '@react-navigation/native'
import NetInfo from '@react-native-community/netinfo'
import { useStores } from "../../../../models"

export interface LobbyExploreScreenProps {
  navigation: any
}

export const LobbyTournamentSatellites: React.FunctionComponent<LobbyExploreScreenProps> = (props) => {
  const isFocused = useIsFocused()
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
  const [pullToRefresh, setPullToRefresh] = useState(false)
  const [count, toggleItemVisiblity] = useState(0)

  const store = useStores()
  const tourney = store.TourneyStore.tourney
  const { isLoading, satelliteList, getTourneyList } = tourney

  useEffect(() => {
    if (isFocused) {
      if (count === 0) {
        toggleItemVisiblity(count + 1)
      }
      NetInfo.fetch().then((state) => {
        setInternetConnectionStatus(!state.isConnected)
      })
    }
    const unsubscribe = props.navigation.addListener('tabPress', e => {
      Vibration.vibrate(200)
    })
    return unsubscribe
  }, [isFocused])

  const getConnectionStatus = () => {
    NetInfo.fetch().then((state) => {
      setInternetConnectionStatus(!state.isConnected)
    })
  }
  return (
    <View style={styles.ContentContainer}>
      {internetConnectionStatus ? (
        <InternetConnectionErrorState connectionStatus={getConnectionStatus}/>
      ) : (isLoading && !pullToRefresh) ? (
        <LobbyLoader visible={true}/>
      ) : (
        <LobbyTournamentsList
          tourneyList={satelliteList}
          getTourneyList={getTourneyList}
          setPullToRefresh={setPullToRefresh}
          pullToRefresh={pullToRefresh}
        />
      )}
    </View>
  )
}
