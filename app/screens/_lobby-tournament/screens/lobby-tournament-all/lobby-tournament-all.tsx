import * as React from 'react'
import { useEffect, useState } from 'react'
import { Vibration, View } from 'react-native'

import styles from '../../lobby-tournament.styles'

import { LobbyTournamentsList } from '../../components'

import { InternetConnectionErrorState, LobbyLoader, LobbyTournamentFilterButtonsPanel } from '../../../../components'

import NetInfo from '@react-native-community/netinfo'
import { useIsFocused } from '@react-navigation/native'

export interface LobbyExploreScreenProps {
  navigation: any
}

export const LobbyTournamentAll: React.FunctionComponent<LobbyExploreScreenProps> = ((props) => {
    const isFocused = useIsFocused()
    const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
    const [loader, setLoader] = useState(true)
    useEffect(() => {
      if (isFocused) {
        NetInfo.fetch().then(state => {
          setInternetConnectionStatus(!state.isConnected)
        })
      }
      setTimeout(() => {
        setLoader(false)
      }, 1000)
      const unsubscribe = props.navigation.addListener('tabPress', e => {
        Vibration.vibrate(200)
      })
      return unsubscribe
    }, [isFocused])

    const getConnectionStatus = () => {
      NetInfo.fetch().then(state => {
        setInternetConnectionStatus(!state.isConnected)
      })
    }

    const renderContent = () => {
      if (internetConnectionStatus) {
        return <InternetConnectionErrorState connectionStatus={getConnectionStatus}/>
      } else {
        if (loader) {
          return <LobbyLoader visible={loader}/>
        } else {
          return <LobbyTournamentsList/>
        }
      }
    }

    return (
      <View style={styles.ContentContainer}>
        <View style={styles.FiltersContainer}>
          <LobbyTournamentFilterButtonsPanel
            filters={['Upcoming', 'Featured', 'Hide Satellites', 'My Tickets']}
          />
        </View>
        {renderContent()}
      </View>
    )
  }
)
