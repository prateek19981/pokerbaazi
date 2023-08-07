import React, { useRef, useEffect } from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './leaderboard-dashboard-list.styles'
import { useNavigation } from '@react-navigation/core'

import { LeaderboardGameType } from '@constants'

import { LeaderboardDashboardListingItem } from '../leaderboard-components'

import { useStores } from '@models'

export interface LeaderboardDashboardProps {
  navigation: any
  route: {
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: string
    }
  }
}

export const LeaderboardDashboardListing: React.FunctionComponent<LeaderboardDashboardProps> = ({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const store = useStores()
  const { leaderboardConfig } = store.AppStaticConfigStore

  const getLeaderboardWinningDetails = useRef(async () => {
    await store.LeaderboardStore.getLeaderboardWinningLedger(0)
    await store.LeaderboardStore.getUserLeaderboardEarningsDetails()
    await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
  }).current

  useEffect(() => {
    getLeaderboardWinningDetails()
  }, [])

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.goBack()
    } else {
      navigation.goBack()
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Leaderboard Dashboard'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />
      {leaderboardConfig.leaderboardDashboardList?.map((item) => (
        <LeaderboardDashboardListingItem key={item.name} data={item} />
      ))}
    </View>
  )
}
