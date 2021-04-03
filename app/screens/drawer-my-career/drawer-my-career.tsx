import React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Tabs } from './components/tabs/tabs'
import { CashGames } from './components/cash-games/cash-games'
import { Tournaments } from './components/tournaments/tournaments'
import { styles } from './drawer-my-career.styles'
import { colors } from '@theme'

const Tab = createMaterialTopTabNavigator()

export const DrawerMyCareer = () => {
  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader title={'My Career'}/>
      <Tab.Navigator
        screenOptions={{
          lazy: true,
          tabBarIndicatorStyle: styles.IndicatorStyle,
          tabBarActiveTintColor: colors.palette.blue04,
          tabBarInactiveTintColor: colors.palette.grey9E,
          tabBarLabelStyle: styles.LabelStyle,
          tabBarPressColor: colors.palette.transparent,
          tabBarBounces: true,
          tabBarScrollEnabled: true,
          tabBarItemStyle: styles.TabBarContentContainerStyle
        }}
      >
        <Tab.Screen name={'CASH GAMES'} component={CashGames}/>
        <Tab.Screen name={'TOURNAMENTS'} component={Tournaments}/>
      </Tab.Navigator>
    </View>
  )
}
