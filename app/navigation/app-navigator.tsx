import React, { useCallback } from 'react'
import { createNativeStackNavigator, NativeStackNavigationOptions } from 'react-native-screens/native-stack'
import { Storybook } from '../../storybook'
import { useStores } from '@models'
import { Device, RootNavigation } from '@utils'
import { StyleProp, Text, ViewStyle } from 'react-native'
import { IconFooter } from '@components'
import { DrawerContentOptions } from '@react-navigation/drawer/src/types'
import { BottomTabBarOptions } from '@react-navigation/bottom-tabs/src/types'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { createDrawerNavigator } from '@react-navigation/drawer'
import * as styles from './app-navigator.styles'
import { colors } from '@theme'
import config from '@config'

import {
  AppDebug,
  BrowserView,
  CashierAddCard,
  CashierAddCash,
  CashierAddCashMethod,
  CashierMain,
  CashierTransactions,
  CashierTransferFunds,
  CashierVerifyAccount,
  CashierWithdrawFunds,
  GuestAutoLogout,
  GuestLoginPassword,
  GuestLoginUsername,
  GuestOneTimePassword,
  GuestRegister,
  GuestRegisterInvite,
  GuestResetPassword,
  GuestSplash,
  GuestVerifyMobile,
  GuestWelcome,
  HomeCashGames,
  HomeCashGamesFilterModal,
  HomeCashGamesItemModal,
  HomeNavigationModal,
  HomeOpenFace,
  HomeTourneyBlindsModal,
  HomeTourneyDetails,
  HomeTourneyDetailsModal,
  HomeTourneyFilterModal,
  HomeTourney,
  PokerTableMain,
  TourneySatelliteListing,
  LobbyHome,
  LobbyDrawer,
  LobbyRewardsStub,
  LobbyExploreStub,
  LobbyMoreStub,
} from '../screens'

import { observer } from 'mobx-react-lite'

const exitRoutes = ['AppDebug', 'LobbyNavigator', 'GuestWelcome']
export const canExit = (routeName: string) => {
  return exitRoutes.includes(routeName)
}

const DebugTabs = config.IS_RELEASE ? null : createNativeStackNavigator()
const MainStack = createNativeStackNavigator()
const HomeStack = createNativeStackNavigator()
const LobbyMenu = createDrawerNavigator()
const LobbyTabs = createBottomTabNavigator()
const TableKeep = createMaterialTopTabNavigator()

const LobbyTabsNavigator = observer((props) => {

  const getTabOptions = useCallback((icon, label) => {
    const getTextColor = (focused) => ({
      color: focused
        ? styles.tabBarOptions.activeTintColor
        : styles.tabBarOptions.inactiveTintColor
    })
    return {
      tabBarIcon: ({ focused }) => <>
        <IconFooter style={styles.tabBarOptions.iconStyle} icon={icon} active={focused}/>
        <Text style={[styles.tabBarOptions.labelStyle, getTextColor(focused)]}>{label}</Text>
      </>
    }
  }, [])

  return (
    <LobbyTabs.Navigator lazy={false} tabBarOptions={styles.tabBarOptions} {...props}>
      <LobbyTabs.Screen name="Home" component={LobbyHome} options={getTabOptions('footer-home', 'Home')} />
      <LobbyTabs.Screen name="Rewards" component={LobbyRewardsStub} options={getTabOptions('footer-rewards', 'Rewards')} />
      <LobbyTabs.Screen name="Explore" component={LobbyExploreStub} options={getTabOptions('footer-explore', 'Explore')} />
      <LobbyTabs.Screen name="Cashier" component={CashierMain} options={getTabOptions('footer-cashier', 'Cashier')} />
      <LobbyTabs.Screen name="More" component={LobbyMoreStub} options={getTabOptions('footer-more', 'More')} />
    </LobbyTabs.Navigator>
  )

})

const AppDrawerNavigator = observer((props) => {

  const drawerContent = useCallback((props) => <LobbyDrawer />, [])

  return (
    <LobbyMenu.Navigator
      screenOptions={{ headerShown: false }}
      drawerStyle={styles.drawerStyle}
      drawerContentOptions={styles.drawerContentOptions}
      drawerContent={drawerContent}
      drawerType={'front'}
      openByDefault={false}
      {...props}
    >
      <LobbyMenu.Screen name="AppDrawer" component={LobbyTabsNavigator} />
      <LobbyMenu.Screen name="PokerTableMain" component={PokerTableMain} options={styles.mainScreenConfig}/>
    </LobbyMenu.Navigator>
  )

})

const HomeStackNavigator = observer((props) => {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }} {...props}>

      <HomeStack.Screen name="LobbyNavigator" component={AppDrawerNavigator} options={styles.mainScreenConfig}/>

      <HomeStack.Screen name="HomeCashGamesFilterModal" component={HomeCashGamesFilterModal} options={styles.baseModalConfig}/>
      <HomeStack.Screen name="HomeCashGamesItemModal" component={HomeCashGamesItemModal} options={styles.baseModalConfig}/>
      <HomeStack.Screen name="HomeTourneyBlindsModal" component={HomeTourneyBlindsModal} options={styles.baseModalConfig}/>
      <HomeStack.Screen name="HomeTourneyFilterModal" component={HomeTourneyFilterModal} options={styles.baseModalConfig}/>
      <HomeStack.Screen name="HomeTourneyDetailsModal" component={HomeTourneyDetailsModal} options={styles.baseModalConfig} />

      <HomeStack.Screen name="HomeCashGames" component={HomeCashGames} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="HomeTourney" component={HomeTourney} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="HomeTourneyDetails" component={HomeTourneyDetails} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="TourneySatelliteListing" component={TourneySatelliteListing} options={styles.mainScreenConfig}/>

      <HomeStack.Screen name="HomeOpenFace" component={HomeOpenFace} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="HomeNavigationModal" component={HomeNavigationModal} options={styles.fadeModalConfig}/>
      <HomeStack.Screen name="CashierMain" component={CashierMain} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="CashierAddCash" component={CashierAddCash} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="CashierTransactions" component={CashierTransactions} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="CashierTransferFunds" component={CashierTransferFunds} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="CashierVerifyAccount" component={CashierVerifyAccount} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="CashierWithdrawFunds" component={CashierWithdrawFunds} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="CashierAddCard" component={CashierAddCard} options={styles.mainScreenConfig}/>
      <HomeStack.Screen name="CashierAddCashMethod" component={CashierAddCashMethod} options={styles.mainScreenConfig}/>

      <HomeStack.Screen name="BrowserView" component={BrowserView} options={styles.mainScreenConfig}/>

    </HomeStack.Navigator>
  )
})

const TableKeepNavigator = observer((props) => {
  return (
    <TableKeep.Navigator lazy={true} tabBar={() => null} {...props}>
      <TableKeep.Screen name="HomeNavigator" component={HomeStackNavigator}/>
      <TableKeep.Screen name="PokerTableMain" component={PokerTableMain}/>
    </TableKeep.Navigator>
  )
})

const MainStackNavigator = observer((props) => {

  const store = useStores()

  return (
    <MainStack.Navigator screenOptions={{ headerShown: false }} {...props}>

      {!store.AuthDetails.isLoggedIn ? (
        <>
          <MainStack.Screen name="GuestWelcome" component={GuestWelcome} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="GuestLoginUsername" component={GuestLoginUsername} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="GuestLoginPassword" component={GuestLoginPassword} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="GuestAutoLogout" component={GuestAutoLogout} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="GuestOneTimePassword" component={GuestOneTimePassword} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="GuestRegister" component={GuestRegister} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="GuestRegisterInvite" component={GuestRegisterInvite} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="GuestResetPassword" component={GuestResetPassword} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="GuestSplash" component={GuestSplash} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="GuestVerifyMobile" component={GuestVerifyMobile} options={styles.mainScreenConfig}/>
          <MainStack.Screen name="BrowserView" component={BrowserView} options={styles.mainScreenConfig}/>
        </>
      ) : (
        <>
          <MainStack.Screen name="TableNavigator" component={TableKeepNavigator} options={styles.mainScreenConfig}/>
          {/* <MainStack.Screen name="HomeNavigator" component={HomeStackNavigator} options={styles.mainScreenConfig}/> */}
          {/* <MainStack.Screen name="PokerTableMain" component={PokerTableMain} options={styles.mainScreenConfig}/> */}
        </>
      )}

    </MainStack.Navigator>
  )

})

const DebugTabsNavigator = observer((props) => {
  return (
    <DebugTabs.Navigator screenOptions={{ headerShown: false }} {...props}>
      <DebugTabs.Screen name="AppDebug" component={AppDebug} options={styles.mainScreenConfig}/>
      <DebugTabs.Screen name="Storybook" component={Storybook} options={styles.mainScreenConfig}/>
      <DebugTabs.Screen name="MainStack" component={MainStackNavigator} options={styles.mainScreenConfig}/>
    </DebugTabs.Navigator>
  )
})

export const RootNavigator = config.IS_RELEASE
  ? MainStackNavigator
  : DebugTabsNavigator
