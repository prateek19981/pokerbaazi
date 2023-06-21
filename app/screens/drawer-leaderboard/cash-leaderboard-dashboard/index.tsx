import React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './index.styles'
import { useNavigation } from '@react-navigation/core'

import { CASH_LEADERBOARD_TABS, LEADERBOARD_TABS } from '@constants'

import { CashLeaderboardDashboardListingItem } from '../components/cash-leaderboard-list-item'
import { LeaderboardDashboardListingItem } from '../components/leader-dashboard-list-item'
import { colors } from '@theme'
import { useStores } from '@models'
import { FloatingRedirection } from '../components/floating-redirection'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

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
  const store = useStores()
  const { filterDetails } = store.LeaderboardStore
  const { leaderboardDashboardConfig } = store.AppStaticConfigStore

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.goBack()
    } else {
      navigation.goBack()
    }
  }

  const onTabPress = (tab) => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_CASH_DASHBOARD_CLICKED, store.AuthStore, { tab: tab.name }, true)
    store.LeaderboardStore.filterDetails.applyFilter({
      ...filterDetails.filterData,
      gameTypeTexas: tab.name === CASH_LEADERBOARD_TABS.holdem.name,
      gameTypePlo: tab.name === CASH_LEADERBOARD_TABS.plo.name,
    })
    navigation.navigate('AllLeaderboards', { ...route.params, gameType: tab.name })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Cash Leaderboard Dashboard'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />

      <View style={styles.rowDirection}>
        <CashLeaderboardDashboardListingItem tab={tabs[0]} onPress={() => onTabPress(tabs[0])} />
        <CashLeaderboardDashboardListingItem tab={tabs[1]} onPress={() => onTabPress(tabs[1])} />
      </View>

      <LeaderboardDashboardListingItem
        tab={leaderboardDashboardConfig.leaderboardDashboardList[2]}
        onPress={() => {
          trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_CASH_DASHBOARD_CLICKED, store.AuthStore, { tab: LEADERBOARD_TABS.myLeaderboards.eventName }, true)
          navigation.navigate('MyLeaderboards', { listType: LEADERBOARD_TABS.myLeaderboards })
        }}
      />

      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'} animated={true} />
    </View>
  )
}
