import * as React from 'react'
import { useEffect, useState } from 'react'
import { InteractionManager, Vibration, View, Text } from "react-native";

import styles from '../../lobby-tournament.styles'

import { LobbyTournamentFilterButtonsPanel, LobbyTournamentsList } from '../../components'

import { InternetConnectionErrorState, LobbyLoader } from '../../../../components'

import NetInfo from '@react-native-community/netinfo'
import { useIsFocused } from '@react-navigation/native'
import { observer } from "mobx-react-lite";
import { useStores } from '../../../../models'

export interface LobbyExploreScreenProps {
  navigation: any
}

export const LobbyTournamentAll: React.FunctionComponent<LobbyExploreScreenProps> = observer((props) => {
  const isFocused = useIsFocused()
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
  const [loader, setLoader] = useState(false)
  const store = useStores()
  const tourney = store.TourneyStore.tourney
  const { isLoading, filterDetails, list, filteredList, getTourneyList } = tourney

  useEffect(() => {
    if (isFocused) {
      NetInfo.fetch().then(state => {
        setInternetConnectionStatus(!state.isConnected)
      })
      getTourneyList()
    }
    setTimeout(() => {
      setLoader(false)
    }, 1000)
    const unsubscribe = props.navigation.addListener('tabPress', e => {
      Vibration.vibrate(200)
    })
    console.log('tourney', list, isLoading)
    return unsubscribe
  }, [isFocused, list])

  // useEffect(() => {
  //   const task = InteractionManager.runAfterInteractions(() => {
  //     getTourneyList()
  //
  //     // fix: transition animation
  //     // setTimeout(() => {
  //     //   setMount(true)
  //     // }, 200)
  //   })
  //
  //   return () => task.cancel()
  // }, [])

  const getConnectionStatus = () => {
    NetInfo.fetch().then(state => {
      setInternetConnectionStatus(!state.isConnected)
    })
  }
  return (
    <View style={styles.ContentContainer}>
      <View style={styles.FiltersContainer}>
        <LobbyTournamentFilterButtonsPanel
          filters={['Upcoming', 'Featured', 'Hide Satellites', 'My Tickets']}
        />
      </View>
      {internetConnectionStatus ? (
        <InternetConnectionErrorState connectionStatus={getConnectionStatus}/>
      ) : loader ? (
        <LobbyLoader visible={loader}/>
      ) : (
        <LobbyTournamentsList tourneyList={list}/>
      )}
    </View>
  )
})
