import React, { useRef, useEffect } from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './leaderboard-dashboard-list.styles'
import { useNavigation } from '@react-navigation/core'

import { LeaderboardGameType, LEADERBOARD_TABS } from '@constants'
import { LeaderboardDashboardListingItem } from '../components/leader-dashboard-list-item'

import Money from '../assets/money_1.svg'
import WinnerPodium from '../assets/winner-podium-1.svg'
import Versus from '../assets/versus_1.svg'
import Winnings from '../assets/winning-coins.svg'
import { useStores } from '@models'

export interface LeaderboardsProps {
  navigation: any
  route: {
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: string
    }
  }
}

const tabs: any = [
  { name: LEADERBOARD_TABS.cashGames.name, label: LEADERBOARD_TABS.cashGames.label, image: 'image_money_1' },
  { name: LEADERBOARD_TABS.tournaments.name, label: LEADERBOARD_TABS.tournaments.label, image: 'image_versus_1' },
  {
    name: LEADERBOARD_TABS.myLeaderboards.name,
    label: LEADERBOARD_TABS.myLeaderboards.label,
    image: 'image_winner_podium_1',
  },
  {
    name: LEADERBOARD_TABS.myWinnings.name,
    label: LEADERBOARD_TABS.myWinnings.label,
    image: 'image_life_time_winnings',
  },
]

export const LeaderboardDashboardListing: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const store = useStores()
  const { leaderboardDashboardConfig } = store.AppStaticConfigStore

  const getLeaderboardWinningDetails = useRef(async () => {
    // setLoading(true)
    await store.LeaderboardStore.getLeaderboardWinningLedger(0)
    await store.LeaderboardStore.getUserLeaderboardEarningsDetails()
    await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
    // setLoading(false)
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
        navigation.navigate('MyLeaderboards', { listType: type })
        break
      case LEADERBOARD_TABS.tournaments.name:
        navigation.navigate('TournamentLeaderboard', { listType: type })
        break
      case LEADERBOARD_TABS.cashGames.name:
        navigation.navigate('CashLeaderboards', { listType: type })
        break
      case LEADERBOARD_TABS.myWinnings.name:
        navigation.navigate('LeaderboardUserStats', { listType: type })
        break
      default:
        break
    }
  }

  console.log(tabs)
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Leaderboard Dashboard'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />
      {leaderboardDashboardConfig.leaderboardDashboardList.map((item) => (
        <LeaderboardDashboardListingItem key={item.name} tab={item} onPress={onTabPress} />
      ))}
    </View>
  )
}
