import React, { memo } from 'react'
import { Device } from '@utils'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { IconFooter } from '../components'
import { Text } from 'react-native'

import { CashierMain, LobbyDrawer, LobbyExploreStub, LobbyHome, LobbyMoreStub, LobbyRewardsStub } from '../screens'

import { colors } from '@theme'
import { BottomTabBarOptions } from '@react-navigation/bottom-tabs/src/types'

const screenWidth = Device.screenWidth

const drawerStyle = {
  width: screenWidth * 0.8,
}

const drawerContentOptions = {
  activeTintColor: colors.palette.pinkE9,
  labelStyle: {
    fontSize: 14,
    color: colors.palette.black,
  },

}

const tabBarOptions = {
  activeTintColor: colors.palette.blue04,
  inactiveTintColor: colors.palette.gray,
  allowFontScaling: false,
  showLabel: false,
  adaptive: false,
  // We hide action bar on Android, but our bottom tabs is thinking that
  // action bar is still there, so we need to suppress notches on Android.
  // We can also use <SafeAreaView> wrapper around <LobbyTabs.Navigator>,
  // as recommended here:
  safeAreaInsets: {
    bottom: Device.isIOS ? null : 0,
  },
  tabStyle: {
    height: 55,
  },
  iconStyle: {},
  labelStyle: {
    fontSize: 10,
    lineHeight: 20,
  },
  style: {
    justifyContent: 'flex-start',
  },
} as BottomTabBarOptions

const getTabOptions = (icon, label) => {
  return {
    tabBarIcon: ({ focused }) => <>
      <IconFooter style={tabBarOptions.iconStyle} icon={icon} active={focused} />
      <Text style={[tabBarOptions.labelStyle, { color: focused ? tabBarOptions.activeTintColor : tabBarOptions.inactiveTintColor }]}>{label}</Text>
    </>,
  }
}

const LobbyTabs = createBottomTabNavigator()
const Drawer = createDrawerNavigator()

const LobbyTabsNavigator = memo((props: any) => {
  return (
    <LobbyTabs.Navigator lazy={false} tabBarOptions={tabBarOptions}>
      <LobbyTabs.Screen name="Home" component={LobbyHome} options={getTabOptions('footer-home', 'Home')}/>
      <LobbyTabs.Screen name="Rewards" component={LobbyRewardsStub} options={getTabOptions('footer-rewards', 'Rewards')}/>
      <LobbyTabs.Screen name="Explore" component={LobbyExploreStub} options={getTabOptions('footer-explore', 'Explore')}/>
      <LobbyTabs.Screen name="Cashier" component={CashierMain} options={getTabOptions('footer-cashier', 'Cashier')}/>
      <LobbyTabs.Screen name="More" component={LobbyMoreStub} options={getTabOptions('footer-more', 'More')}/>
    </LobbyTabs.Navigator>
  )
})

const LobbyDrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerStyle={drawerStyle}
      drawerContentOptions={drawerContentOptions}
      drawerContent={props => <LobbyDrawer />}
      drawerType={'front'}
      openByDefault={false}
    >
      <Drawer.Screen
        name="lobby-drawer"
        component={LobbyTabsNavigator}
        options={{ headerShown: false }}
      />
    </Drawer.Navigator>
  )
}

export function LobbyNavigator() {
  return <LobbyDrawerNavigator/>
}
