import * as React from 'react'
import { useEffect, useState } from 'react'
import { InteractionManager, Vibration, View } from 'react-native'

import { styles } from '../../home-tourneys.styles'

import { MainTourneysList } from '../../components/list/list'

import { InternetError } from '../../../../components/internet-error/internet-error'
import { LoadProgress } from '../../../../components/load-progress/load-progress'

import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

export interface LobbyExploreScreenProps {
  navigation: any
}

export const TabAll: React.FunctionComponent<LobbyExploreScreenProps> = observer((props) => {
  const isFocused = useIsFocused()
  const [loader, setLoader] = useState(false)
  const [pullToRefresh, setPullToRefresh] = useState(false)
  const store = useStores()
  const tourney = store.HomeTourneysList
  const { isLoading, filteredList, fetch, isTimeoutError } = tourney

  useEffect(() => {
    let timeout
    const task = InteractionManager.runAfterInteractions(() => {
      timeout = setTimeout(() => {
        setLoader(false)
      }, 1000)
      const unsubscribe = props.navigation.addListener('tabPress', e => {
        Vibration.vibrate(200)
      })
      return unsubscribe
    })
    return () => {
      timeout && clearTimeout(timeout)
      return task.cancel()
    }
  }, [props.navigation])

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
