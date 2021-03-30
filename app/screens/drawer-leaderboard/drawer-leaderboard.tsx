import * as React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { ScreenHeader } from '@components'
import { styles } from './drawer-leaderboard.styles'
import { Device } from '@utils'
import { useStores } from '@models'
import { CashLeaderboard } from './components/cash-leaderboard'
import { TournamentLeaderboard } from './components/tournament-leaderboard'
import { Tabs } from './components/tabs/tabs'

const Tab = createMaterialTopTabNavigator()

export interface LeaderboardsProps {
  navigation: any
  route: {
    params: {
      tab?: string
    }
  }
}

export const Leaderboards: React.FunctionComponent<LeaderboardsProps> = () => {
  const width = Device.screenWidth
  // const { tab } = props.route?.params || {}
  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'Leaderboards'}
      />
      <Tab.Navigator screenOptions={{ lazy: true }} initialLayout={{ width: width, height: 100 }} tabBar={props => <Tabs {...props} />}>
        <Tab.Screen name="TOURNAMENT" component={TournamentLeaderboard} />
        <Tab.Screen name="CASH" component={CashLeaderboard} />
      </Tab.Navigator>
    </View>
  )
}
