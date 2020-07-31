import * as React from 'react'
// import { observer } from 'mobx-react-lite'
import { View, ViewStyle, Text, Vibration } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { useState } from 'react'
import { useEffect } from 'react'
import NetInfo from '@react-native-community/netinfo'
import {
  InternetConnectionErrorState,
  LobbyTournamentFilterButtonsPanel,
  LobbyTournamentsList,
  LobbyLoader
} from '../../../../components'

export interface LobbyExploreScreenProps {
  navigation: any
}

export const LobbyTournamentPpl: React.FunctionComponent<LobbyExploreScreenProps> = ((props) => {
  // const { someStore } = useStores()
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
  return (
    <View style={{ flex: 1, justifyContent: 'space-between' }}>
      {count !== 0 ? <><View style={{ marginVertical: 6, zIndex: 1 }}>
        <LobbyTournamentFilterButtonsPanel
          filters={['Upcoming', 'Featured', 'Hide Satellites', 'My Tickets']}
        />
      </View>
      {internetConnectionStatus ? (
        <InternetConnectionErrorState connectionStatus={getConnectionStatus}/>
      ) : (
        <LobbyTournamentsList/>
      )}</>: <LobbyLoader visible={true}/>}
    </View>
  )
})
