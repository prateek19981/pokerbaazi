import * as React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './index.styles'
import { useNavigation } from '@react-navigation/core'

import { CASH_LEADERBOARD_TABS, LEADERBOARD_TABS } from '@constants'

import WinnerPodium from '../assets/winner-podium_1.svg'
import { CashLeaderboardDashboardListingItem } from '../components/cash-leaderboard-list-item'
import { LeaderboardDashboardListingItem } from '../components/leader-dashboard-list-item'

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
  { name: CASH_LEADERBOARD_TABS.cashGames.name, label: CASH_LEADERBOARD_TABS.cashGames.label, image: 'image_playing_cards' },
  {
    name: CASH_LEADERBOARD_TABS.tournaments.name,
    label: CASH_LEADERBOARD_TABS.tournaments.label,
    image: 'image_suit',
  },
  {
    name: CASH_LEADERBOARD_TABS.tournaments.name,
    label: CASH_LEADERBOARD_TABS.myLeaderboards.label,
    image: 'image_suit',
  },
]

export const CashLeaderboardDashboardListing: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.goBack()
    } else {
      navigation.goBack()
    }
  }

  const onTabPress = (type) => {
    navigation.navigate('StakesSelection', { ...route.params, gameType: type })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Cash Leader Dashboard'} onBackButtonPress={onBackButtonPress} />

      <View style={{ flexDirection: 'row' }}>
        <CashLeaderboardDashboardListingItem gradient={['#3763FDB2', '#15BFFDB2', '#15BFFD00']} tab={tabs[0]} onPress={onTabPress} />
        <CashLeaderboardDashboardListingItem tab={tabs[1]} onPress={onTabPress} />
      </View>

      <LeaderboardDashboardListingItem
        tab={{
          name: LEADERBOARD_TABS.tournaments.name,
          label: LEADERBOARD_TABS.myLeaderboards.label,
          image: () => <WinnerPodium />,
        }}
        onPress={() => navigation.navigate('MyLeaderboards', { listType: LEADERBOARD_TABS.myLeaderboards })}
      />
    </View>
  )
}
