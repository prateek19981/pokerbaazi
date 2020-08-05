import React from 'react'
import { FooterIcon } from '../components'
import device from '../utils/device'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import {
  // LobbyCashierScreen,
  // LobbyExploreScreen,
  // LobbyHomeScreen,
  // LobbyCashGames,
  // LobbyMoreScreen,
  // LobbyRewardsScreen,
  LobbyHomeScreen,
} from '../screens'

const tabBarOptions = {
  activeTintColor: '#041B67',
  inactiveTintColor: 'gray',
  allowFontScaling: false,
  adaptive: false,
  // We hide action bar on Android, but our bottom tabs is thinking that
  // action bar is still there, so we need to suppress notches on Android.
  // We can also use <SafeAreaView> wrapper around <LobbyTabs.Navigator>,
  // as recommended here:
  safeAreaInsets: {
    bottom: device.isIOS ? null : 0,
  },
  tabStyle: {
    marginTop: 6,
  },
  labelStyle: {
    fontSize: 10,
    marginBottom: 8,
  },
  style: { height: 60 },
}

const getTabOptions = (icon) => {
  return {
    tabBarIcon: ({ focused }) => <FooterIcon icon={icon} active={focused}/>,
  }
}

const LobbyTabs = createBottomTabNavigator()

export function LobbyNavigator() {
  return (
    <LobbyTabs.Navigator tabBarOptions={tabBarOptions}>
      <LobbyTabs.Screen name="Home" component={LobbyHomeScreen} options={getTabOptions('home')}/>
      {/* <LobbyTabs.Screen name="Rewards" component={LobbyRewardsScreen} options={getTabOptions('rewards')}/>
      <LobbyTabs.Screen name="Explore" component={LobbyExploreScreen} options={getTabOptions('explore')}/>
      <LobbyTabs.Screen name="Cashier" component={LobbyCashierScreen} options={getTabOptions('cashier')}/>
      <LobbyTabs.Screen name="More" component={LobbyMoreScreen} options={getTabOptions('more')}/> */}
    </LobbyTabs.Navigator>
  )
}
