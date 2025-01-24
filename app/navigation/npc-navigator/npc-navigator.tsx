import { CustomText } from '@components'
import { TABS_MIN_WIDTH } from '@constants'
import { useStores } from '@models'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { IndiaLeaderboard } from '@screens'

import { colors, fonts, useTheme } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useEffect } from 'react'
import { TextStyle } from 'react-native'
import { makeTopTabBarScreenOptions, TAB_BAR_DEFAULT_HEIGHT } from '../navigator-styles/navigator-styles'

const Tab = createMaterialTopTabNavigator()
const tabsVisibleInFirstView = 2

export enum PT_HOME_TAB_TYPES {
  ACTIVE = 'Active',
  COMPLETED = 'Completed'
}
const IndiaLb = (): React.JSX.Element => <IndiaLeaderboard />
const StateLb = (): React.JSX.Element => <IndiaLeaderboard isStateLb />
export const tabs: { name: string; component: React.FC }[] = [
  { name: 'India Leaderboard', component: IndiaLb },
  { name: 'State Leaderboard', component: StateLb }
]

const tabBarLabelStyle = {
  color: colors.palette.gold7F,
  fontSize: 14,
  fontFamily: fonts.semibold,
  justifyContent: 'center',
  alignItems: 'center',
  textTransform: 'none',
  width: Math.max(Device.screenWidth / tabsVisibleInFirstView, TABS_MIN_WIDTH),
  position: 'relative',
  textAlign: 'center'
} as TextStyle

const inactiveTabBarLabelStyle = {
  color: colors.palette.greyD3D,
  fontFamily: fonts.regular
} as TextStyle

const tabBarItemStyle = {
  backgroundColor: colors.palette.black00,
  width: Device.screenWidth / tabsVisibleInFirstView
}

const tabBarIndicatorStyle = {
  backgroundColor: colors.palette.yellowF1,
  width: Device.screenWidth / tabsVisibleInFirstView,
  height: 2,
  bottom: -2,
  borderTopLeftRadius: 4,
  borderTopRightRadius: 4
}

export const NpcNavigator: React.FC = () => {
  const { isDark } = useTheme()
  const store = useStores()
  const { updateActiveTab } = store.NPCStore

  const updateTab = (tabName: string): void => {
    updateActiveTab(tabName)
    trackEventCleverTap(TRACK_EVENTS.NPC_TABS_CLICKED, store?.AuthStore, { screenName: tabName })
  }

  useEffect(() => {
    updateTab(tabs[0].name)
  }, [])

  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, tabsVisibleInFirstView, TAB_BAR_DEFAULT_HEIGHT)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      screenListeners={({ route }) => ({
        tabPress: (): void => {
          updateTab(route.name)
        },
        swipeEnd: (): void => {
          updateTab(route.name)
        }
      })}
      sceneContainerStyle={{ backgroundColor: colors.palette.black00 }}
    >
      {tabs.map((tab) => (
        <Tab.Screen
          key={tab.name}
          {...tab}
          options={{
            tabBarLabel: ({ focused }) => (
              <CustomText
                testID={tab.name === tabs[0].name ? 'npc-india-leaderboard' : 'npc-state-leaderboard'}
                style={[tabBarLabelStyle, !focused && inactiveTabBarLabelStyle]}
              >
                {tab.name}
              </CustomText>
            ),
            tabBarItemStyle: tabBarItemStyle,
            tabBarIndicatorStyle: tabBarIndicatorStyle
          }}
        />
      ))}
    </Tab.Navigator>
  )
}
