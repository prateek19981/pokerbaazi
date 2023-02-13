import React, { FunctionComponent } from "react"
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs"
import { Device } from '@utils'
import { useTheme } from "@theme"
import { makeTopTabBarScreenOptions, TAB_BAR_TOURNEY_DETAILS_HEIGHT } from "@navigation"
import { CustomText } from '@components'

import { styles } from './home-tourney-navigator.styles'

const Tab = createMaterialTopTabNavigator()

interface HomeTourneyTopNavigatorProps {
  tabs: any[]
  route
  renderScreen: (a: any, b: any) => React.ReactNode
  tabPress: FunctionType
}

const width = Device.screenWidth

export const HomeTourneyTopNavigator: FunctionComponent<HomeTourneyTopNavigatorProps> = (props) => {
  const { tabs, route, renderScreen, tabPress } = props
  const { tab } = route?.params || { tab: 'AllTourneysList' }

  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 4, TAB_BAR_TOURNEY_DETAILS_HEIGHT)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
      initialRouteName={tab}
    >
      {
        tabs.map(tab => {
          return (
            <Tab.Screen name={tab.name}
              key={tab.name}
              options={{
                tabBarItemStyle: [styles.TabBarItem, { width: width / tabs.length }],
                tabBarLabel: ({ focused }) => <CustomText style={[styles.LabelStyle, {
                  color: focused
                    ? colors.bottomTabNavigatorIconColorActive
                    : colors.bottomTabNavigatorIconColorInactive
                }]}>{tab.label}</CustomText>,
                tabBarIcon: () => tab.image,
              }}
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
