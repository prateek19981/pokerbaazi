import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import { POKER_TV_TABS } from '@constants'

import { TabBar } from './components'
import { PokerTvLearn } from '../../screens/poker-tv-home/components/poker-tv-learn/poker-tv-learn'
import { PokerTvMain } from '../../screens/poker-tv-home/components/poker-tv-main/poker-tv-main'
import { styles, TabBarOptions } from './poker-tv-navigator.styles'

const BottomTab = createBottomTabNavigator()

const tabs: any[] = [
  { name: POKER_TV_TABS.pokerTv.name, label: POKER_TV_TABS.pokerTv.label, component: PokerTvMain },
  { name: POKER_TV_TABS.learn.name, label: POKER_TV_TABS.learn.label, component: PokerTvLearn },
]

export interface PokerTvNavigatorProps {
  route: {
    params: {
      tab?: string
    }
  }
  params: {
    tab?: string
  }
  getHomeScreenData: FunctionType
}

export const PokerTvTopNavigator = (props: PokerTvNavigatorProps) => {
  const { route, params, getHomeScreenData } = props
  const initialTab = route.params?.tab || params?.tab

  return (
    <BottomTab.Navigator
      screenOptions={TabBarOptions}
      sceneContainerStyle={styles.SceneContainerStyle}
      initialRouteName={initialTab}
      tabBar={props => <TabBar {...props} />}
    >
      {tabs.map((tab) => (
        <BottomTab.Screen
          key={tab.name}
          options={{ label: tab.label }}
          initialParams={{ getHomeScreenData }}
          {...tab}
        />)
      )}
    </BottomTab.Navigator>
  )
}
