import React from 'react'

import { POKER_TV_SERIES_LISTING_TABS, POKER_TV_SERIES_TAB_BAR_HEIGHT } from '@constants'
import { PokerTvShortsList, PokerTvVideosList } from '@screens'
import { styles, TabBarOptions } from './poker-tv-series-navigator.styles'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { TabBar } from './components'

const PokerTVSeriesListingTabs = createBottomTabNavigator()

export interface PokerTvSeriesNavigatorProps {
  route?: {
    params: {
      tab?: string
    }
  }
  params?: {
    tab?: string
  }
  getSeriesData: FunctionType
  seriesId: number
  subSeriesId?: number
}

const initialProps = { showHeader: false, listStyle: { ...{ paddingTop: POKER_TV_SERIES_TAB_BAR_HEIGHT } } }
const tabs: any[] = [
  { name: POKER_TV_SERIES_LISTING_TABS.videos.name, label: POKER_TV_SERIES_LISTING_TABS.videos.label, component: PokerTvVideosList, props: initialProps },
  { name: POKER_TV_SERIES_LISTING_TABS.shorts.name, label: POKER_TV_SERIES_LISTING_TABS.shorts.label, component: PokerTvShortsList, props: initialProps },
]

export const PokerTvSeriesListingNavigator = (props: PokerTvSeriesNavigatorProps) => {
  const { route, params, getSeriesData, seriesId, subSeriesId } = props
  const initialTab = route.params?.tab || params?.tab

  return (
    <PokerTVSeriesListingTabs.Navigator
      screenOptions={TabBarOptions}
      sceneContainerStyle={styles.SceneContainerStyle}
      initialRouteName={initialTab}
      tabBar={(props) => <TabBar {...props} />}
    >
      {tabs.map(({ name, label, component: Screen, props: initialProps }) => (
        <PokerTVSeriesListingTabs.Screen
          key={name}
          name={name}
          options={{ label }}
          initialParams={{ getSeriesData, seriesId, subSeriesId }}
        >
          {props => <Screen {...props} {...initialProps} />}
        </PokerTVSeriesListingTabs.Screen>)
      )}
    </PokerTVSeriesListingTabs.Navigator>
  )
}
