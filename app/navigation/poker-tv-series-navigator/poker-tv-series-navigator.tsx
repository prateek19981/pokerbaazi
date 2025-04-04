import React, { useRef, useState } from 'react'

import { AUTOPAUSE_VIDEO_OFFSET, CARD_LAYOUT_TYPE, POKER_TV_SERIES_LISTING_TABS, HEADER_HEIGHT } from '@constants'
import { styles, TabBarOptions } from './poker-tv-series-navigator.styles'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { getScreen, ScreenType } from '@screens'
import { CustomView } from '@components'
import { runOnJS, useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { TabBarLogical, TabBarLogicalRef } from './components'
import { TabBar, TabBarRef } from './components/tab-bar/tab-bar'
import { ViewLessFooter } from '../../screens/poker-tv-videos-list/components'
import { useNavigation } from '@react-navigation/native'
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
  setScrollY: (n: number) => void
  FooterComponent?: React.FC
  cardLayout?: CARD_LAYOUT_TYPE
  groupType: 'category'|'tag'|'player'
  groupId: number
  tabHeader: React.JSX.Element | null
  title: string
  showViewLess: boolean
}

const initialProps = {
  showHeader: false
}

const tabs: {
  name: 'VideosSeries' | 'ShortsSeries'
  label: string
  component: ScreenType
  props: ObjectType
}[]
= [
  { name: POKER_TV_SERIES_LISTING_TABS.videos.name, label: POKER_TV_SERIES_LISTING_TABS.videos.label, component: 'PokerTvVideosList' as ScreenType, props: initialProps },
  { name: POKER_TV_SERIES_LISTING_TABS.shorts.name, label: POKER_TV_SERIES_LISTING_TABS.shorts.label, component: 'PokerTvShortsList' as ScreenType, props: initialProps }
]

export const PokerTvSeriesListingNavigator = (props: PokerTvSeriesNavigatorProps) => {
  const { route, params, groupType, title, showViewLess, groupId, getSeriesData, seriesId, subSeriesId, setScrollY, FooterComponent, cardLayout } = props
  const initialTab = route?.params?.tab || params?.tab

  const navigation = useNavigation()
  const tabBarLogicalRef = useRef<TabBarLogicalRef|null>(null)
  const tabBarRef = useRef<TabBarRef| null>(null)

  const scrollY = useSharedValue(0)
  const prevScrollY = useSharedValue(0)

  const [initialPadding, setInitialPadding] = useState(0)

  const onTabBarPress = useRef((routeName: 'VideosSeries' | 'ShortsSeries'): void => {
    tabBarLogicalRef.current?.onPress(routeName)
  }).current

  const scrollHandler = useAnimatedScrollHandler((event) => {
    'worklet'
    scrollY.value = event.contentOffset.y
    if (scrollY.value > AUTOPAUSE_VIDEO_OFFSET && prevScrollY.value < AUTOPAUSE_VIDEO_OFFSET) {
      runOnJS(setScrollY)(scrollY.value)
    } else if (scrollY.value < AUTOPAUSE_VIDEO_OFFSET && prevScrollY.value > AUTOPAUSE_VIDEO_OFFSET)  {
      runOnJS(setScrollY)(scrollY.value)
    }
    prevScrollY.value = scrollY.value
  })

  const dummyScrollY = useSharedValue(HEADER_HEIGHT)
  const animationProps = { scrollHandler, initialPadding, scrollY }
  return (
    <CustomView style={styles.SceneContainerStyle}>
      <PokerTVSeriesListingTabs.Navigator
        sceneContainerStyle={styles.SceneContainerStyle}
        initialRouteName={initialTab}
        tabBar={(props) => <TabBarLogical setSelectedIndex={tabBarRef.current?.setSelectedIndex}  ref={tabBarLogicalRef} {...props}/>}>
        {
          tabs.map(({ name, component, props: initialProps }) => {
            const Component = getScreen(component)
            return (
              <PokerTVSeriesListingTabs.Screen
                navigationKey={`${name}${seriesId}`}
                key={`${name}${seriesId}`}
                name={name}
                options={TabBarOptions}
                initialParams={{ getSeriesData, seriesId, subSeriesId, cardLayout, FooterComponent, groupType, groupId, fromSeriesGroup: showViewLess }}
              >
                {
                  (props) => <Component
                    {...props}
                    {...initialProps}
                    {...animationProps}
                  />
                }
              </PokerTVSeriesListingTabs.Screen>)
          })
        }
      </PokerTVSeriesListingTabs.Navigator>
      <TabBar
        title={title}
        groupType={groupType}
        ref={tabBarRef}
        tabs={tabs}
        onPressTab={onTabBarPress}
        setInitialPadding={(val) => {setInitialPadding(val)}}
        scrollY={ props?.tabHeader ? scrollY : dummyScrollY}
        tabHeader={props?.tabHeader}
      />
      <ViewLessFooter isVisible={showViewLess} onPress={() => navigation.goBack()} />
    </CustomView>
  )
}