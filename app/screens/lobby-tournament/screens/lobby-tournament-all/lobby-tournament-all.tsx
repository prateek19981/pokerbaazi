import * as React from 'react'
// import { observer } from 'mobx-react-lite'
import { View, ViewStyle, Text, Vibration } from 'react-native'
import {
  InternetConnectionErrorState,
  LobbyLoader,
  LobbyTournamentFilterButtonsPanel,
  LobbyTournamentsList,
  LobbyTournamentTabs,
} from '../../../../components'
import { useState, useEffect } from 'react'
import NetInfo from '@react-native-community/netinfo'
import { useIsFocused } from '@react-navigation/native'

export interface LobbyExploreScreenProps {
  navigation: any
}

export const LobbyTournamentAll: React.FunctionComponent<LobbyExploreScreenProps> = ((props) => {
    // const { someStore } = useStores()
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
    return (
      <View style={{ flex: 1, justifyContent: 'space-between' }}>
        <View style={{ top: 0, marginVertical: 6, zIndex: 1 }}>
          <LobbyTournamentFilterButtonsPanel
            filters={['Upcoming', 'Featured', 'Hide Satellites', 'My Tickets']}
          />
        </View>
        {/* <View style={{ marginHorizontal: 14 }}>
        <LobbyTournamentBanner />
      </View> */}
        {internetConnectionStatus ? (
          <InternetConnectionErrorState connectionStatus={getConnectionStatus} />
        ) : loader ? (
          <LobbyLoader visible={loader} />
        ) : (
          <LobbyTournamentsList />
        )}
      </View>
    )
  }
)
