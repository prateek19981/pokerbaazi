import React from 'react'

import { POKER_TV_TABS } from '@constants'
import { PokerTvLearn, PokerTvLearnInterface } from '../../screens/poker-tv-home/components/poker-tv-learn/poker-tv-learn'
import { PokerTvMain, PokerTvMainInterface } from '../../screens/poker-tv-home/components/poker-tv-main/poker-tv-main'
import { styles, TabBarOptions } from './poker-tv-navigator.styles'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { TabBar } from './components'

const PokerTVTabs = createBottomTabNavigator()

export interface PokerTvNavigatorProps {
  tab?: string
}

const tabs: {
  name: string
  label: string
  component: React.FC<PokerTvLearnInterface|PokerTvMainInterface>
}[] = [
  { name: POKER_TV_TABS.pokerTv.name, label: POKER_TV_TABS.pokerTv.label, component: PokerTvMain },
  { name: POKER_TV_TABS.learn.name, label: POKER_TV_TABS.learn.label, component: PokerTvLearn }
]

export const PokerTvTopNavigator: React.FC<PokerTvNavigatorProps> = (props) => {
  const { tab: initialTab } = props
  return (
    <PokerTVTabs.Navigator
      screenOptions={TabBarOptions}
      sceneContainerStyle={styles.SceneContainerStyle}
      initialRouteName={initialTab}
      tabBar={(props) => <TabBar {...props} />}
    >
      {tabs.map((tab) => (
        <PokerTVTabs.Screen
          key={tab.name}
          navigationKey={tab.name}
          options={{ label: tab.label }}
          {...tab}
        />)
      )}
    </PokerTVTabs.Navigator>
  )
}
