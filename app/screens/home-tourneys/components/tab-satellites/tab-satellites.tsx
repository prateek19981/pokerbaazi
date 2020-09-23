import * as React from 'react'
import { useEffect, useState } from 'react'
import { Vibration, View } from 'react-native'

import { styles } from '../../home-tourneys.styles'

import { MainTourneysList } from '../../components/list/list'
import { InternetError } from '../../../../components/internet-error/internet-error'
import { LoadProgress } from '../../../../components/load-progress/load-progress'
import { useIsFocused } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

export interface TabSatellitesProps {
  navigation: any
}

export const TabSatellites: React.FunctionComponent<TabSatellitesProps> = observer((props) => {
  const isFocused = useIsFocused()
  const [pullToRefresh, setPullToRefresh] = useState(false)
  const [count, toggleItemVisiblity] = useState(0)

  const store = useStores()
  const tourney = store.HomeTourneysList
  const { isLoading, satelliteList, fetch, isTimeoutError } = tourney

  useEffect(() => {
    if (isFocused) {
      if (count === 0) {
        toggleItemVisiblity(count + 1)
      }
    }
    const unsubscribe = props.navigation.addListener('tabPress', e => {
      Vibration.vibrate(200)
    })
    return unsubscribe
  }, [count, isFocused, props.navigation])

  return (
    <View style={styles.ContentContainer}>
      {isTimeoutError ? (
        <InternetError connectionStatus={() => {}}/>
      ) : (isLoading && !pullToRefresh) ? (
        <LoadProgress visible={true}/>
      ) : (
        <MainTourneysList
          tourneyList={satelliteList}
          getTourneyList={fetch}
          setPullToRefresh={setPullToRefresh}
          pullToRefresh={pullToRefresh}
        />
      )}
    </View>
  )
})
