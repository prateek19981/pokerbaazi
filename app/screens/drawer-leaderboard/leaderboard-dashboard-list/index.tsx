import * as React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './leaderboard-dashboard-list.styles'
import { useNavigation } from '@react-navigation/core'

import { LEADERBOARD_TABS } from '@constants'
import { LeaderboardDashboardListingItem } from '../components/leader-dashboard-list-item'

import Money from '../assets/money_1.svg'
import WinnerPodium from '../assets/winner-podium_1.svg'
import Versus from '../assets/versus_1.svg'
import { colors } from '@theme'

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
]

export const LeaderboardDashboardListing: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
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
    if (type === 'myLeaderboard') {
      navigation.navigate('MyLeaderboards', { listType: type })
      return
    }
    navigation.navigate('CashLeaderboards', { listType: type })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Leader Dashboard'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />
      {tabs.map((item) => (
        <LeaderboardDashboardListingItem key={item.name} tab={item} onPress={onTabPress} />
      ))}
    </View>
  )
}
