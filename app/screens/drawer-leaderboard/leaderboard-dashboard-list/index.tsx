import React, { useRef, useEffect } from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './leaderboard-dashboard-list.styles'
import { useNavigation } from '@react-navigation/core'

import { LeaderboardGameType, LEADERBOARD_TABS } from '@constants'
import { LeaderboardDashboardListingItem } from '../components/leader-dashboard-list-item'

import { useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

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
  const { leaderboardDashboardConfig } = store.AppStaticConfigStore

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

  const onTabPress = (type) => {
    switch (type) {
      case LEADERBOARD_TABS.myLeaderboards.name:
        trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_DASHBOARD_CLICKED, store.AuthStore, { tab: LEADERBOARD_TABS.myLeaderboards.eventName }, true)
        navigation.navigate('MyLeaderboards', { listType: type })
        break
      case LEADERBOARD_TABS.tournaments.name:
        trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_DASHBOARD_CLICKED, store.AuthStore, { tab: LEADERBOARD_TABS.tournaments.eventName }, true)
        navigation.navigate('TournamentLeaderboard', { listType: type })
        break
      case LEADERBOARD_TABS.cashGames.name:
        trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_DASHBOARD_CLICKED, store.AuthStore, { tab: LEADERBOARD_TABS.cashGames.eventName }, true)
        navigation.navigate('CashLeaderboards', { listType: type })
        break
      case LEADERBOARD_TABS.myWinnings.name:
        trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_DASHBOARD_CLICKED, store.AuthStore, { tab: LEADERBOARD_TABS.myWinnings.eventName }, true)
        navigation.navigate('LeaderboardUserStats', { listType: type })
        break
      default:
        break
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Leaderboard Dashboard'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />
      {leaderboardDashboardConfig.leaderboardDashboardList.map((item) => (
        <LeaderboardDashboardListingItem key={item.name} tab={item} onPress={onTabPress} />
      ))}
    </View>
  )
}
