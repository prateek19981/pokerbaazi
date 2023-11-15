import React, { FunctionComponent, useCallback } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device } from '@utils'
import { useTheme } from '@theme'
import { makeTopTabBarScreenOptions, TAB_BAR_TOURNEY_DETAILS_HEIGHT } from '@navigation'
import { styles } from './home-sng-navigator.styles'
import { CustomText } from '@components'

const Tab = createMaterialTopTabNavigator()

interface HomeSNGNavigatorProps {
  tabs: any[]
  route
  renderScreen: (a: any, b: any) => React.ReactNode
  tabPress?: FunctionType
}

const width = Device.screenWidth

export const HomeSNGNavigator: FunctionComponent<HomeSNGNavigatorProps> = (props) => {
  const { tabs, route, renderScreen, tabPress } = props
  const { tab } = route?.params || { tab: 'AllSNGList' }

  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 3, TAB_BAR_TOURNEY_DETAILS_HEIGHT)

  const getTabOptions = useCallback((label, image) => {
    return {
      tabBarItemStyle: [styles.TabBarItem, { width: width / tabs.length }],
      tabBarIcon: () => image,
      tabBarLabel: ({ focused }) => <CustomText style={[styles.LabelStyle, {
        color: focused
          ? colors.bottomTabNavigatorIconColorActive
          : colors.bottomTabNavigatorIconColorInactive
      }]}>{label}</CustomText>,
    }
  }, [isDark])

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width, height: TAB_BAR_TOURNEY_DETAILS_HEIGHT }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorHigh }}
      initialRouteName={tab}
    >
      {
        tabs.map(tab => {
          return (
            <Tab.Screen
              name={tab.name}
              key={tab.name}
              options={getTabOptions(tab.label, tab.image)}
              listeners={{
                tabPress: e => {
                  tabPress(e)
                },
                swipeStart: e => {
                  tabPress(e)
                }
              }}
            >
              {(props) => renderScreen(props, tab)}
            </Tab.Screen>
          )
        })
      }
    </Tab.Navigator>
  )
}
