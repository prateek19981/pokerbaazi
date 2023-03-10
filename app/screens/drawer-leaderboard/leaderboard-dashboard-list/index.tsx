import React, { useRef, useEffect } from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './leaderboard-dashboard-list.styles'
import { useNavigation } from '@react-navigation/core'

import { LeaderboardGameType, LEADERBOARD_TABS } from '@constants'
import { LeaderboardDashboardListingItem } from '../components/leader-dashboard-list-item'

import Money from '../assets/money_1.svg'
import WinnerPodium from '../assets/winner-podium_1.svg'
import Versus from '../assets/versus_1.svg'
import Winnings from '../assets/winning-coins.svg'
import { LeaderboardCongratulations } from '../components/leaderboard-congratulations/leaderboard-congratulations'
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
  { name: LEADERBOARD_TABS.cashGames.name, label: LEADERBOARD_TABS.cashGames.label, image: () => <Money /> },
  { name: LEADERBOARD_TABS.tournaments.name, label: LEADERBOARD_TABS.tournaments.label, image: () => <Versus /> },
  {
    name: LEADERBOARD_TABS.myLeaderboards.name,
    label: LEADERBOARD_TABS.myLeaderboards.label,
    image: () => <WinnerPodium />,
  },
  {
    name: LEADERBOARD_TABS.myWinnings.name,
    label: LEADERBOARD_TABS.myWinnings.label,
    image: () => <Winnings height={80}/>,
  },
]

export const LeaderboardDashboardListing: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const store = useStores()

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
  // return <LeaderboardCongratulations/>
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Leader Dashboard'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />
      {tabs.map((item) => (
        <LeaderboardDashboardListingItem key={item.name} tab={item} onPress={onTabPress} />
      ))}
    </View>
  )
}
