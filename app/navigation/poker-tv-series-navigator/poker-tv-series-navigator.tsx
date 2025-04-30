import React from 'react'

import { CARD_LAYOUT_TYPE, POKER_TV_SERIES_LISTING_TABS, POKER_TV_SERIES_NAVIGATION_TYPE } from '@constants'
import { styles, TabBarOptions } from './poker-tv-series-navigator.styles'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { getScreen, ScreenType } from '@screens'
import { CustomView, ScreenHeader } from '@components'
import { TabBar } from './components'
import { ViewLessFooter } from '../../screens/poker-tv-videos-list/components'
import { useNavigation } from '@react-navigation/native'
const PokerTVSeriesListingTabs = createBottomTabNavigator()

export interface PokerTvSeriesNavigatorProps {
  cardLayout?: CARD_LAYOUT_TYPE
  tab: 'VideosSeries' | 'ShortsSeries'
  groupType: 'category' | 'tag' | 'player'
  groupId: number
  seriesId: number
  subSeriesId?: number
  title: string
  showViewLess: boolean
}

const tabs: {
  name: 'VideosSeries' | 'ShortsSeries'
  label: string
  component: ScreenType
}[] = [
  {
    name: POKER_TV_SERIES_LISTING_TABS.videos.name,
    label: POKER_TV_SERIES_LISTING_TABS.videos.label,
    component: 'PokerTvVideosList' as ScreenType
  },
  {
    name: POKER_TV_SERIES_LISTING_TABS.shorts.name,
    label: POKER_TV_SERIES_LISTING_TABS.shorts.label,
    component: 'PokerTvShortsList' as ScreenType
  }
]

export const PokerTvSeriesListingNavigator: React.FC<PokerTvSeriesNavigatorProps> = (props) => {
  const { groupType, title, showViewLess, groupId, seriesId, subSeriesId, cardLayout, tab } = props
  const navigation = useNavigation()

  return (
    <CustomView style={styles.SceneContainerStyle}>
      <ScreenHeader isModal={false} avatarImage={null} showUsername={false} title={title} titleStyle={styles.TitleStyle} containerStyle={styles.HeaderContainerStyle} />
      <PokerTVSeriesListingTabs.Navigator
        sceneContainerStyle={styles.SceneContainerStyle}
        initialRouteName={tab}
        tabBar={(props) => <TabBar {...props} groupType={groupType} tabs={tabs} />}
      >
        {tabs.map(({ name, component }) => {
          const Component = getScreen(component)
          return (
            <PokerTVSeriesListingTabs.Screen
              navigationKey={`${name}${seriesId}`}
              key={`${name}${seriesId}`}
              name={name}
              options={TabBarOptions}
              initialParams={{
                seriesId,
                subSeriesId,
                cardLayout,
                groupType,
                groupId,
                fromSeriesGroup: showViewLess,
                // default props for series navigation.
                showHeader: false,
                navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SERIES
              }}
            >
              {
                (props) => <CustomView style={styles.NavigatorTabbarMargin}>
                  <Component {...props} />
                </CustomView>
              }
            </PokerTVSeriesListingTabs.Screen>
          )
        })}
      </PokerTVSeriesListingTabs.Navigator>
      <ViewLessFooter isVisible={showViewLess} onPress={() => navigation.goBack()} />
    </CustomView>
  )
}