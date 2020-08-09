import * as React from 'react'
import { useEffect, useState } from 'react'
import { Vibration, View } from 'react-native'

import styles from '../../lobby-tournament.styles'

import { LobbyTournamentFilterButtonsPanel, InternetConnectionErrorState, LobbyLoader } from '../../../../components'

import { LobbyTournamentsList } from '../../components'

import { useIsFocused } from '@react-navigation/native'
import NetInfo from '@react-native-community/netinfo'

export interface LobbyExploreScreenProps {
  navigation: any
}

export const LobbyTournamentPpl: React.FunctionComponent<LobbyExploreScreenProps> = ((props) => {
  const isFocused = useIsFocused()
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
  const [count, toggleItemVisiblity] = useState(0)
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
  const renderContent = () => {
    if (count !== 0) {
      return (
        <>
          <View style={styles.FiltersContainer}>
            <LobbyTournamentFilterButtonsPanel
              filters={['Upcoming', 'Featured', 'Hide Satellites', 'My Tickets']}
            />
          </View>
          {internetConnectionStatus ? (
            <InternetConnectionErrorState connectionStatus={getConnectionStatus}/>
          ) : (
            <LobbyTournamentsList/>
          )}
        </>
      )
    } else {
      return <LobbyLoader visible={true}/>
    }
  }
  return (
    <View style={styles.ContentContainer}>
      {renderContent()}
    </View>
  )
})
