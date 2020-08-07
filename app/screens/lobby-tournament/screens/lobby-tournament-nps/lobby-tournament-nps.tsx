import * as React from 'react'
import { useEffect, useState } from 'react'
import { Vibration, View } from 'react-native'

import styles from '../../lobby-tournament.styles'

import { LobbyTournamentsList } from '../../components'

import { InternetConnectionErrorState, LobbyLoader } from '../../../../components'

import { useIsFocused } from '@react-navigation/native'
import NetInfo from '@react-native-community/netinfo'
import { useStores } from '../../../../models'

export interface LobbyExploreScreenProps {
  navigation: any
}

export const LobbyTournamentNps: React.FunctionComponent<LobbyExploreScreenProps> = (props) => {
  const isFocused = useIsFocused()
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
  const [count, toggleItemVisiblity] = useState(0)

  const store = useStores()
  const tourney = store.TourneyStore.tourney
  const { isLoading, npsList } = tourney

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
      {count !== 0 ? <><View style={styles.FiltersContainer}>
        {/* <LobbyTournamentFilterButtonsPanel */}
        {/*  filters={['Upcoming', 'Featured', 'My Tickets']} */}
        {/* /> */}
      </View>
      {internetConnectionStatus ? (
        <InternetConnectionErrorState connectionStatus={getConnectionStatus}/>
      ) : (
        <LobbyTournamentsList tourneyList={npsList} />
      )}</> : <LobbyLoader visible={true}/>}
    </View>
  )
}
