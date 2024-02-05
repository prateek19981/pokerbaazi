import * as React from 'react'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { PokerTvLearn } from '../../screens/poker-tv-home/components/poker-tv-learn/poker-tv-learn'
import { PokerTvMain } from '../../screens/poker-tv-home/components/poker-tv-main/poker-tv-main'
import { styles, TabBarOptions } from './poker-tv-navigator.styles'
import { POKER_TV_TABS } from '@constants'
import { useStores } from '@models'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { TabBar } from './components'

const BottomTab = createBottomTabNavigator()

const tabs: any[] = [
  { name: POKER_TV_TABS.pokerTv.name, label: POKER_TV_TABS.pokerTv.label, component: PokerTvMain },
  { name: POKER_TV_TABS.learn.name, label: POKER_TV_TABS.learn.label, component: PokerTvLearn },
]

export interface PokerTvNavigatorProps {
  route: {
    params: {
      tab?: string,
    }
  }
  getHomeScreenData: FunctionType
}

export const PokerTvTopNavigator: React.FunctionComponent<PokerTvNavigatorProps> = (props) => {
  const store = useStores()
  const defaultTab = store.AppStateStore.isM0M3User ? POKER_TV_TABS.learn.name : POKER_TV_TABS.pokerTv.name
  const { route, getHomeScreenData } = props
  const { tab = defaultTab } = route.params || {}

  const { setSelectedTab } = store.PokerTvStore

  const onTabPress = (tab) => {
    if (tab?.target?.toLowerCase()?.includes('learn')) {
      trackEventCleverTap(TRACK_EVENTS.TAB_CHANGED, store.AuthStore, {
        tab_name: POKER_TV_TABS.learn.name
      })
      setSelectedTab(POKER_TV_TABS.learn.name)
    } else {
      trackEventCleverTap(TRACK_EVENTS.TAB_CHANGED, store.AuthStore, {
        tab_name: POKER_TV_TABS.pokerTv.name
      })
      setSelectedTab(POKER_TV_TABS.pokerTv.name)
    }
  }

  return (
    <BottomTab.Navigator
      screenOptions={TabBarOptions}
      sceneContainerStyle={styles.SceneContainerStyle}
      initialRouteName={tab}
      tabBar={props => <TabBar {...props} />}
    >
      {tabs.map((tab) => (
        <BottomTab.Screen
          listeners={{ tabPress: onTabPress }}
          key={tab.name}
          options={{ label: tab.label }}
          initialParams={{ getHomeScreenData }}
          {...tab}
        />)
      )}
    </BottomTab.Navigator>
  )
}
