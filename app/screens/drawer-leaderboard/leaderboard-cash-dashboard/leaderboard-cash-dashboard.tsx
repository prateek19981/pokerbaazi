import React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './leaderboard-cash-dashboard.styles'
import { useNavigation } from '@react-navigation/core'

import { CASH_LEADERBOARD_TABS } from '@constants'
import { colors } from '@theme'
import { useStores } from '@models'

import { TRACK_EVENTS, deeplinkNavigate, trackEventCleverTap } from '@utils'
import { CashLeaderboardDashboardListingItem, LeaderboardDashboardListingItem, FloatingRedirection } from '../leaderboard-components/'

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
  const { leaderboardConfig } = store.AppStaticConfigStore

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.goBack()
    } else {
      navigation.goBack()
    }
  }

  const onTabPress = (type) => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_CASH_DASHBOARD_CLICKED, store.AuthStore, { tab: type }, true)
    store.LeaderboardStore.filterDetails.applyFilter({
      ...filterDetails.filterData,
      gameTypeTexas: type === CASH_LEADERBOARD_TABS.holdem.name,
      gameTypePlo: type === CASH_LEADERBOARD_TABS.plo.name,
    })
    navigation.navigate('AllLeaderboards', { ...route.params, gameType: type })
  }

  const onMyLeaderboardPress = () => {
    const data = leaderboardConfig.leaderboardDashboardList[2]
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_CASH_DASHBOARD_CLICKED, store.AuthStore, { tab: data?.event }, true)
    deeplinkNavigate(navigation, data, store)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Cash Leaderboard Dashboard'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />

      <View style={styles.rowDirection}>
        <CashLeaderboardDashboardListingItem tab={tabs[0]} onPress={onTabPress} />
        <CashLeaderboardDashboardListingItem tab={tabs[1]} onPress={onTabPress} />
      </View>

      <LeaderboardDashboardListingItem data={leaderboardConfig.leaderboardDashboardList[2]} onPress={onMyLeaderboardPress}/>

      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'} animated={true} />
    </View>
  )
}
