import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import { POKER_TV_TABS } from '@constants'

import { TabBar } from './components'
import { PokerTvLearn } from '../../screens/poker-tv-home/components/poker-tv-learn/poker-tv-learn'
import { PokerTvMain } from '../../screens/poker-tv-home/components/poker-tv-main/poker-tv-main'
import { styles, TabBarOptions } from './poker-tv-navigator.styles'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { CustomFastText, CustomImage, CustomText } from '@components'
import { images } from '@utils'
import { View } from 'react-native'
import { colors } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const PokerTVTabs = createMaterialTopTabNavigator()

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

const tabs: any[] = [
  { name: POKER_TV_TABS.pokerTv.name, label: POKER_TV_TABS.pokerTv.label, component: PokerTvMain },
  { name: POKER_TV_TABS.learn.name, label: POKER_TV_TABS.learn.label, component: PokerTvLearn },
]

const TabLabel = ({ focused, label, name }) => {
  const imageName = name === POKER_TV_TABS.learn.name
    ? (focused ? 'image_learn_tab_icon_focused' : 'image_learn_tab_icon')
    : (focused ? 'image_poker_tv_tab_icon_focused' : 'image_poker_tv_tab_icon')
  return (
    <View style={styles.TabLabelContainer}>
      <CustomImage source={images[imageName]} style={styles.TabIcon} />
      <CustomFastText style={[styles.TabLabel, focused && styles.TabLabelFocused]}>{label}</CustomFastText>
    </View>
  )
}

const ScreenOptions = {
  swipeEnabled: false,
  lazy: true,
  tabBarStyle: styles.TabBarStyle,
  tabBarIndicatorStyle: styles.TabBarIndicatorStyle,
}

const InitialLayout = {
  width: Device.screenWidth,
  height: Device.screenHeight
}

export const PokerTvTopNavigator = (props: PokerTvNavigatorProps) => {
  const { route, params, getHomeScreenData } = props
  const initialTab = route.params?.tab || params?.tab

  return (
    <PokerTVTabs.Navigator
      screenOptions={ScreenOptions}
      sceneContainerStyle={styles.SceneContainerStyle}
      initialRouteName={initialTab}
      initialLayout={InitialLayout}
    >
      {tabs.map((tab) => (
        <PokerTVTabs.Screen
          key={tab.name}
          options={{
            tabBarLabel: ({ focused }) => <TabLabel focused={focused} label={tab.label} name={tab.name}/>,
          }}
          initialParams={{ getHomeScreenData }}
          {...tab}
        />)
      )}
    </PokerTVTabs.Navigator>
  )
}
