import React from 'react'
import device from '../utils/device'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { FooterIcon, LobbyDrawerContent } from '../components'

import {
  LobbyCashierScreen,
  LobbyExploreScreen,
  LobbyHomeScreen,
  LobbyMoreScreen,
  LobbyRewardsScreen,
} from '../screens'

import { colors } from '../theme'

const screenWidth = device.screenWidth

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
const Drawer = createDrawerNavigator()

const LobbyTabsNavigator = () => {
  return (
    <LobbyTabs.Navigator tabBarOptions={tabBarOptions}>
      <LobbyTabs.Screen name="Home"  component={LobbyHomeScreen} options={getTabOptions('home')}/>
      <LobbyTabs.Screen name="Rewards" component={LobbyRewardsScreen} options={getTabOptions('rewards')}/>
      <LobbyTabs.Screen name="Explore" component={LobbyExploreScreen} options={getTabOptions('explore')}/>
      <LobbyTabs.Screen name="Cashier" component={LobbyCashierScreen} options={getTabOptions('cashier')}/>
      <LobbyTabs.Screen name="More" component={LobbyMoreScreen} options={getTabOptions('more')}/>
    </LobbyTabs.Navigator>
  )
}

const LobbyDrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerStyle={drawerStyle}
      drawerContentOptions={drawerContentOptions}
      drawerContent={props => <LobbyDrawerContent/>}
    >
      <Drawer.Screen name="lobby-drawer" component={LobbyTabsNavigator}/>
    </Drawer.Navigator>
  )
}

export function LobbyNavigator() {
  return <LobbyDrawerNavigator/>
}
