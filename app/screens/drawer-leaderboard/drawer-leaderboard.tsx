import * as React from 'react'
import { View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { ScreenHeader } from '@components'
import { styles } from './drawer-leaderboard.styles'
import { Device } from '@utils'
import { CashLeaderboard } from './components/cash-leaderboard'
import { TournamentLeaderboard } from './components/tournament-leaderboard'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/core'

const Tab = createMaterialTopTabNavigator()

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

export const Leaderboards: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
  const width = Device.screenWidth
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Leaderboards'} onBackButtonPress={onBackButtonPress}/>
      <Tab.Navigator
        screenOptions={{
          lazy: false,
          tabBarIndicatorStyle: styles.IndicatorStyle,
          tabBarActiveTintColor: colors.palette.blue04,
          tabBarInactiveTintColor: colors.palette.grey9E,
          tabBarLabelStyle: styles.LabelStyle,
          tabBarPressColor: colors.palette.transparent,
          tabBarBounces: true,
          tabBarScrollEnabled: true,
          tabBarItemStyle: styles.TabBarContentContainerStyle
        }}
      >
        <Tab.Screen name="Tournament" component={TournamentLeaderboard} />
        <Tab.Screen name="Cash" component={CashLeaderboard} />
      </Tab.Navigator>
    </View>
  )
}
