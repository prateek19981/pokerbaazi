import * as React from 'react'
import { useEffect, useState } from 'react'
import { Vibration, View } from 'react-native'

import { styles } from '../../main-tourneys.styles'

import { MainTourneysList } from '../../components/list/list'

import { InternetError } from '../../../../components/internet-error/internet-error'
import { LoadProgress } from '../../../../components/load-progress/load-progress'
import { useIsFocused } from '@react-navigation/native'
import NetInfo from '@react-native-community/netinfo'
import { useStores } from '../../../../models'

export interface TabNpsProps {
  navigation: any
}

export const TabNps: React.FunctionComponent<TabNpsProps> = (props) => {
  // const { someStore } = useStores()
  const isFocused = useIsFocused()
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
  const [pullToRefresh, setPullToRefresh] = useState(false)
  const [count, toggleItemVisiblity] = useState(0)

  const store = useStores()
  const tourney = store.TourneyStore.tourney
  const { isLoading, npsList, getTourneyList } = tourney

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
        <InternetError connectionStatus={getConnectionStatus}/>
      ) : (isLoading && !pullToRefresh) ? (
        <LoadProgress visible={true}/>
      ) : (
        <MainTourneysList
          tourneyList={npsList}
          getTourneyList={getTourneyList}
          setPullToRefresh={setPullToRefresh}
          pullToRefresh={pullToRefresh}
        />
      )}
    </View>
  )
}
