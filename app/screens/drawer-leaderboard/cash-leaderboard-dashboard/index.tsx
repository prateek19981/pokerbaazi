import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './index.styles'
import { useNavigation } from '@react-navigation/core'

import { CASH_LEADERBOARD_TABS, LeaderboardGameType, LEADERBOARD_TABS } from '@constants'

import WinnerPodium from '../assets/winner-podium-1.svg'
import { CashLeaderboardDashboardListingItem } from '../components/cash-leaderboard-list-item'
import { LeaderboardDashboardListingItem } from '../components/leader-dashboard-list-item'
import { colors } from '@theme'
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
  {
    name: CASH_LEADERBOARD_TABS.holdem.name,
    label: CASH_LEADERBOARD_TABS.holdem.label,
    image: 'image_playing_cards',
    borderColor: colors.palette.blueDB2,
  },
  {
    name: CASH_LEADERBOARD_TABS.plo.name,
    label: CASH_LEADERBOARD_TABS.plo.label,
    image: 'image_suit',
    borderColor: colors.palette.red9B2,
  },
  {
    name: CASH_LEADERBOARD_TABS.myLeaderboards.name,
    label: CASH_LEADERBOARD_TABS.myLeaderboards.label,
    image: 'image_suit',
  },
]

export const CashLeaderboardDashboardListing: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  // const [isLoading, setIsLoading] = useState(true)
  const store = useStores()
  const { filterDetails, filteredStakes } = store.LeaderboardStore
  const { leaderboardDashboardConfig } = store.AppStaticConfigStore

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.goBack()
    } else {
      navigation.goBack()
    }
  }

  useEffect(() => {
    (async () => {
      // setIsLoading(true)
      // await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
      // setIsLoading(false)
    })()

    return () => {
      // store.LeaderboardStore.filterDetails.clearFilters()
    }
  }, [])

  const onTabPress = (type) => {
    store.LeaderboardStore.filterDetails.applyFilter({
      ...filterDetails.filterData,
      gameTypeTexas: type === CASH_LEADERBOARD_TABS.holdem.name,
      gameTypePlo: type === CASH_LEADERBOARD_TABS.plo.name,
    })
    navigation.navigate('AllLeaderboards', { ...route.params, gameType: type })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Cash Leaderboard Dashboard'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />

      <View style={styles.rowDirection}>
        <CashLeaderboardDashboardListingItem tab={tabs[0]} onPress={onTabPress} />
        <CashLeaderboardDashboardListingItem tab={tabs[1]} onPress={onTabPress} />
      </View>

      <LeaderboardDashboardListingItem
        // tab={{
        //   name: LEADERBOARD_TABS.tournaments.name,
        //   label: LEADERBOARD_TABS.myLeaderboards.label,
        //   image: () => <WinnerPodium height={96}/>,
        // }}
        tab={leaderboardDashboardConfig.leaderboardDashboardList[2]}
        onPress={() => navigation.navigate('MyLeaderboards', { listType: LEADERBOARD_TABS.myLeaderboards })}
      />
    </View>
  )
}
