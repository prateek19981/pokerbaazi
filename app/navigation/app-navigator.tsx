/**
 * The root navigator is used to switch between major navigation flows of your app.
 * Generally speaking, it will contain an auth flow (registration, login, forgot password)
 * and a "main" flow (which is contained in your PrimaryNavigator) which the user
 * will use once logged in.
 */
import React, { useCallback, useEffect } from 'react'
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native'
import { createNativeStackNavigator, NativeStackNavigationOptions } from 'react-native-screens/native-stack'

import {
  AppDebug,
  BrowserView,
  CashierAddCash,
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
  HomeTourneys,
  PokerModalAddon,
  PokerModalBuyIn,
  PokerModalCommon,
  PokerModalGameTableStats,
  PokerModalMiniTourneyComponent,
  PokerModalPlayerDetails,
  PokerModalRebuy,
  PokerModalSettings,
  PokerModalTheme,
  PokerModalTopup,
  PokerModalTourney,
  PokerModalTourneyBreak,
  PokerTableMain,
  TourneySatelliteListing,
} from '../screens'

// import { PokerTableMain } from '../screens/poker-table-main/poker-table-main'
import { LobbyNavigator } from './lobby-navigator'
import { Storybook } from '../../storybook'

import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import config from '@config'
import { Device } from '@utils'
import { MAX_OPEN_TABLES } from '../models/poker-tables/poker-table-main'
import { Alert, AlertButton } from 'react-native'

/**
 * This type allows TypeScript to know what routes are defined in this navigator
 * as well as what properties (if any) they might take when navigating to them.
 *
 * We recommend using MobX-State-Tree store(s) to handle state rather than navigation params.
 *
 * For more information, see this documentation:
 *   https://reactnavigation.org/docs/params/
 *   https://reactnavigation.org/docs/typescript#type-checking-the-navigator
 */
export type RootParamList = {
  Coordinator: undefined
  AppDebug: undefined
  Storybook: undefined
  CashierMain: undefined
  CashierAddCash: undefined
  CashierTransactions: undefined
  CashierTransferFunds: undefined
  CashierVerifyAccount: undefined
  CashierWithdrawFunds: undefined
  GuestAutoLogout: undefined
  GuestLoginUsername: undefined
  GuestLoginPassword: undefined
  GuestOneTimePassword: undefined
  GuestRegister: undefined
  GuestRegisterInvite: undefined
  GuestResetPassword: undefined
  GuestSplash: undefined
  GuestVerifyMobile: undefined
  GuestWelcome: undefined
  LobbyNavigator: undefined
  LobbyHome: undefined
  LobbyOffers: undefined
  HomeCashGames: undefined
  HomeCashGamesFilterModal: undefined
  HomeCashGamesItemModal: undefined
  HomeNavigationModal: undefined
  HomeOpenFace: undefined
  HomeTourneyDetails: undefined
  TourneySatelliteListing: undefined
  HomeTourneys: undefined
  HomeTourneyBlindsModal: undefined
  HomeTourneyFilterModal: undefined
  HomeTourneyDetailsModal: undefined
  PokerTableMain: undefined
  PokerModalAddon: undefined
  PokerModalCommon: undefined
  PokerModalGameTableStats: undefined
  PokerModalMiniTourney: undefined
  PokerModalPlayerDetails: undefined
  PokerModalRebuy: undefined
  PokerModalSettings: undefined
  PokerModalTheme: undefined
  PokerModalTopup: undefined
  PokerModalTourney: undefined
  PokerModalTourneyBreak: undefined
  PokerModalBuyIn: undefined
  BrowserView: undefined
  InitialRoute: undefined
}

const Stack = createNativeStackNavigator<RootParamList>()

const mainScreenConfig: NativeStackNavigationOptions = {
  stackAnimation: Device.isIOS ? 'default' : 'fade',
}

const baseModalConfig: NativeStackNavigationOptions = {
  stackPresentation: Device.isIOS ? 'modal' : 'transparentModal',
}

const fadeModalConfig: NativeStackNavigationOptions = {
  stackAnimation: 'fade',
  stackPresentation: 'transparentModal',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
}

const InitialRoute: React.FunctionComponent<{ navigation: any }> = observer(({ navigation }) => {
  const store = useStores()
  const startRoute = config.IS_RELEASE ? 'GuestWelcome' : 'AppDebug'
  const authDetails = store.AuthDetails
  const autoOpenTables = store.PokerTables.autoOpenTables
  const navigationState = navigation.dangerouslyGetState()
  const route = navigationState.routes[navigationState.index]

  // FIXME: This is a very rough assumption that we'll always hit InitialRoute.
  //        For example, when we're in DEV mode and there is an initial navigation state,
  //        we may easily navigate directly to an open table, for example. Should move
  //        this code somewhere else. E.g. a separate component used from app.tsx.

  const listener = useCallback((table) => {
    if (store.PokerTables.openTables.length <= MAX_OPEN_TABLES) {
      Alert.alert('Tournament starting',
        'The tournament is now starting. Would you like to open game table right away?',
        [
          {
            text: 'Yes',
            onPress: () => {
              navigation.navigate('PokerTableMain', { openTableIds: table })
            },
            style: 'default'
          }, {
            text: 'No',
            onPress: () => {},
            style: 'destructive'
          }
        ])
    } else {
      const buttons = store.PokerTables.openTables.map((table, index): AlertButton => ({
        text: `Table-${index + 1}`,
        onPress: () => {
          store.PokerTables.exitTable(table)
          navigation.navigate('PokerTableMain', { openTableIds: table })
        },
        style: 'destructive'
      }))
      Alert.alert('Tournament starting',
        'The tournament is now starting. Would you like to replace one of your open tables with this tournament?',
        [...buttons, {
          text: 'No',
          onPress: () => {},
          style: 'destructive'
        }
        ])
    }
  }, [])

  useEffect(() => {
    if (authDetails.isLoggedIn) {
      store.lobbyConnector.on('openPokerTable', listener)
    } else {
      if (store.lobbyConnector)
        store.lobbyConnector.removeListener('openPokerTable', listener)
    }
  }, [authDetails.isLoggedIn])

  if (authDetails.isLoggedIn && autoOpenTables.length)
    navigation.navigate('PokerTableMain', { openTableIds: autoOpenTables })

  else if (authDetails.isLoggedIn && route.name === 'InitialRoute')
    navigation.navigate('LobbyNavigator')

  else if (authDetails.isLoggedIn && route.name === startRoute)
    navigation.navigate('LobbyNavigator')

  else if (!authDetails.isLoggedIn && authDetails.autoLogout)
    navigation.navigate('GuestAutoLogout')

  else if (!authDetails.isLoggedIn && route.name === 'InitialRoute')
    navigation.navigate(startRoute)

  return null
})

const RootStack = observer(() => {
  const store = useStores()
  const authDetails = store.AuthDetails

  return (
    <Stack.Navigator initialRouteName={'InitialRoute'} screenOptions={{ headerShown: false }}>
      <Stack.Screen name="InitialRoute" component={InitialRoute} />

      {!config.IS_RELEASE && (
        <>
          <Stack.Screen name="AppDebug" component={AppDebug}/>
          <Stack.Screen name="Storybook" component={Storybook}/>
        </>
      )}

      {!authDetails.isLoggedIn ? (
        <>
          <Stack.Screen name="GuestLoginUsername" component={GuestLoginUsername} options={mainScreenConfig}/>
          <Stack.Screen name="GuestLoginPassword" component={GuestLoginPassword} options={mainScreenConfig}/>
          <Stack.Screen name="GuestAutoLogout" component={GuestAutoLogout} options={mainScreenConfig}/>
          <Stack.Screen name="GuestOneTimePassword" component={GuestOneTimePassword} options={mainScreenConfig}/>
          <Stack.Screen name="GuestRegister" component={GuestRegister} options={mainScreenConfig}/>
          <Stack.Screen name="GuestRegisterInvite" component={GuestRegisterInvite} options={mainScreenConfig}/>
          <Stack.Screen name="GuestResetPassword" component={GuestResetPassword} options={mainScreenConfig}/>
          <Stack.Screen name="GuestSplash" component={GuestSplash} options={mainScreenConfig}/>
          <Stack.Screen name="GuestVerifyMobile" component={GuestVerifyMobile} options={mainScreenConfig}/>
          <Stack.Screen name="GuestWelcome" component={GuestWelcome} options={mainScreenConfig}/>
          <Stack.Screen name="BrowserView" component={BrowserView} options={mainScreenConfig}/>
        </>
      ) : (
        <>
          <Stack.Screen name="LobbyNavigator" component={LobbyNavigator} options={mainScreenConfig}/>
          <Stack.Screen name="HomeCashGames" component={HomeCashGames} options={mainScreenConfig}/>
          <Stack.Screen name="HomeCashGamesFilterModal" component={HomeCashGamesFilterModal} options={baseModalConfig}/>
          <Stack.Screen name="HomeCashGamesItemModal" component={HomeCashGamesItemModal} options={baseModalConfig}/>
          <Stack.Screen name="HomeTourneys" component={HomeTourneys} options={mainScreenConfig}/>
          <Stack.Screen name="HomeTourneyBlindsModal" component={HomeTourneyBlindsModal} options={baseModalConfig}/>
          <Stack.Screen name="HomeTourneyFilterModal" component={HomeTourneyFilterModal} options={baseModalConfig}/>
          <Stack.Screen name="HomeTourneyDetails" component={HomeTourneyDetails} options={mainScreenConfig}/>
          <Stack.Screen name="TourneySatelliteListing" component={TourneySatelliteListing} options={mainScreenConfig}/>

          <Stack.Screen
            name="HomeTourneyDetailsModal"
            component={HomeTourneyDetailsModal}
            options={{
              stackPresentation: 'transparentModal',
            }}
          />
          <Stack.Screen name="HomeOpenFace" component={HomeOpenFace} options={mainScreenConfig}/>
          <Stack.Screen name="HomeNavigationModal" component={HomeNavigationModal} options={fadeModalConfig}/>
          <Stack.Screen name="CashierMain" component={CashierMain} options={mainScreenConfig}/>
          <Stack.Screen name="CashierAddCash" component={CashierAddCash} options={mainScreenConfig}/>
          <Stack.Screen name="CashierTransactions" component={CashierTransactions} options={mainScreenConfig}/>
          <Stack.Screen name="CashierTransferFunds" component={CashierTransferFunds} options={mainScreenConfig}/>
          <Stack.Screen name="CashierVerifyAccount" component={CashierVerifyAccount} options={mainScreenConfig}/>
          <Stack.Screen name="CashierWithdrawFunds" component={CashierWithdrawFunds} options={mainScreenConfig}/>
          <Stack.Screen name="PokerTableMain" component={PokerTableMain} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalAddon" component={PokerModalAddon} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalCommon" component={PokerModalCommon} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalGameTableStats" component={PokerModalGameTableStats} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalMiniTourney" component={PokerModalMiniTourneyComponent} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalUserDetails" component={PokerModalPlayerDetails} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalRebuy" component={PokerModalRebuy} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalSettings" component={PokerModalSettings} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalTheme" component={PokerModalTheme} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalTopup" component={PokerModalTopup} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalTourney" component={PokerModalTourney} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalTourneyBreak" component={PokerModalTourneyBreak} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalBuyIn" component={PokerModalBuyIn} options={mainScreenConfig}/>
          <Stack.Screen name="BrowserView" component={BrowserView} options={mainScreenConfig}/>
        </>
      )}
    </Stack.Navigator>
  )
})

export const AppNavigator = React.forwardRef<NavigationContainerRef,
  Partial<React.ComponentProps<typeof NavigationContainer>>>((props, ref) => {
    return (
      <NavigationContainer {...props} ref={ref}>
        <RootStack/>
      </NavigationContainer>
    )
  })

AppNavigator.displayName = 'RootNavigator'

/**
 * A list of routes from which we're allowed to leave the app when
 * the user presses the back button on Android.
 *
 * Anything not on this list will be a standard `back` action in
 * react-navigation.
 *
 * `canExit` is used in ./app/app.tsx in the `useBackButtonHandler` hook.
 */
const exitRoutes = ['AppDebug', 'LobbyNavigator', 'GuestWelcome']
export const canExit = (routeName: string) => exitRoutes.includes(routeName)
