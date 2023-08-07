import * as React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './leaderboards.styles'
import { useNavigation } from '@react-navigation/core'
import { MyLeaderboardTabNavigator } from '../../navigation/my-leaderboard-tab-navigator'
import { LeaderboardDashboardListing } from './leaderboard-dashboard'
import { CashLeaderboardDashboardListing } from './leaderboard-cash-dashboard'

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

export const MyLeaderboards: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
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
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'My Leaderboards'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer}/>
      <MyLeaderboardTabNavigator />
    </View>
  )
}

export const LeaderboardDashboard = {
  leaderboard: LeaderboardDashboardListing,
  cashLeaderboard: CashLeaderboardDashboardListing,
  myLeaderBoard: MyLeaderboards,
}
