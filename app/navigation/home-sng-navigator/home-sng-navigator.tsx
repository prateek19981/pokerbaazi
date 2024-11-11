import { CustomText } from '@components'
import { makeTopTabBarScreenOptions, TAB_BAR_TOURNEY_DETAILS_HEIGHT } from '@navigation'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from '@theme'

import { Device } from '@utils'
import React, { FunctionComponent, JSX, useCallback } from 'react'
import { styles } from './home-sng-navigator.styles'

const Tab = createMaterialTopTabNavigator()

export interface SNGTab {
  name: string
  list: TourneyType[]
  label: string
  image: JSX.Element
}

interface HomeSNGNavigatorProps {
  tabs: SNGTab[]
  route: { params: { tab?: string } }
  renderScreen: (a: any, b: SNGTab) => JSX.Element
  tabPress: FunctionType
}

const width = Device.screenWidth

export const HomeSNGNavigator: FunctionComponent<HomeSNGNavigatorProps> = (props) => {
  const { tabs, route, renderScreen, tabPress } = props
  const { tab } = route?.params || { tab: 'AllSNGList' }

  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 3, TAB_BAR_TOURNEY_DETAILS_HEIGHT)

  const getTabOptions = useCallback((label: string, image: JSX.Element) => ({
    tabBarItemStyle: [styles.TabBarItem, { width: width / tabs.length }],
    tabBarIcon: (): JSX.Element => image,
    tabBarLabel: ({ focused }): JSX.Element => (
      <CustomText
        style={[
          styles.LabelStyle,
          {
            color: focused ? colors.bottomTabNavigatorIconColorActive : colors.bottomTabNavigatorIconColorInactive
          }
        ]}
      >
        {label}
      </CustomText>
    )
  }), [isDark])

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width, height: TAB_BAR_TOURNEY_DETAILS_HEIGHT }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorHigh }}
      initialRouteName={tab}
    >
      {tabs.map((sngTab) => (
        <Tab.Screen
          name={sngTab.name}
          key={sngTab.name}
          options={getTabOptions(sngTab.label, sngTab.image)}
          listeners={{ tabPress, swipeStart: tabPress }}
        >
          {(screenProps) => renderScreen(screenProps, sngTab)}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}
