import * as React from 'react'
import { CustomImage } from '@components'
import { useTheme, colors } from '@theme'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { Device, TRACK_EVENTS, images, trackEventCleverTap } from '@utils'
import { PokerTvLearn } from '../../screens/poker-tv-home/components/poker-tv-learn/poker-tv-learn'
import { PokerTvMain } from '../../screens/poker-tv-home/components/poker-tv-main/poker-tv-main'
import { styles } from './poker-tv-navigator.styles'
import { POKER_TV_TABS } from '@constants'
import { useStores } from '@models'

const Tab = createMaterialTopTabNavigator()

const getTabOptions = (name: string, label: string) => {

  const getTabIcon = (focused: boolean) => {
    const imageName = name === POKER_TV_TABS.learn.name ? (focused ? 'image_learn_tab_icon_focused' : 'image_learn_tab_icon') : (focused ? 'image_poker_tv_tab_icon_focused' : 'image_poker_tv_tab_icon')
    return (
      <CustomImage source={images[imageName]} style={!focused && styles.TabUnfocusedStyle} width={22} height={22} />
    )
  }
  return {
    tabBarIcon: ({ focused }) => getTabIcon(focused),
    tabBarItemStyle: styles.TabBarItemStyle,
    tabBarLabel: label,
    tabBarLabelStyle: styles.TabBarLabelStyle
  }
}

const customStyleOptions = {
  tabBarIndicatorStyle: {
    backgroundColor: colors.palette.white,
  },
  tabBarActiveTintColor: colors.palette.white,
  tabBarBounces: false,
  tabBarScrollEnabled: false,
  tabBarStyle: {
    backgroundColor: colors.palette.black00,
  },
  swipeEnabled: false
}

const tabs: any[] = [
  { name: POKER_TV_TABS.learn.name, label: POKER_TV_TABS.learn.label, component: PokerTvLearn },
  { name: POKER_TV_TABS.pokerTv.name, label: POKER_TV_TABS.pokerTv.label, component: PokerTvMain },
]

export interface PokerTvNavigatorProps {
  route: {
    params: {
      tab?: string,
    }
  }
}

export const PokerTvTopNavigator: React.FunctionComponent<PokerTvNavigatorProps> = (props) => {
  const { colors, isDark } = useTheme()
  const { route } = props
  const { tab = POKER_TV_TABS.learn.name } = route.params || {}
  const store = useStores()

  const { setSelectedTab } = store.PokerTvStore
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2, 46, customStyleOptions)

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
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
      initialRouteName={tab}
    >
      {tabs.map((tab) => (<Tab.Screen listeners={{ tabPress: onTabPress }} options={getTabOptions(tab.name, tab.label)} key={tab.name} {...tab} />))}
    </Tab.Navigator>
  )
}
