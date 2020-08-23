/**
 * The root navigator is used to switch between major navigation flows of your app.
 * Generally speaking, it will contain an auth flow (registration, login, forgot password)
 * and a "main" flow (which is contained in your PrimaryNavigator) which the user
 * will use once logged in.
 */
import React from 'react'
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native'
import { createNativeStackNavigator, NativeStackNavigationOptions } from 'react-native-screens/native-stack'

import {
  AppDebug,
  WebView,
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
  HomeTourneys,
  HomeTourneyBlindsModal,
  HomeTourneyDetails,
  HomeTourneyFilterModal,
  HomeOpenFace,
  HomeNavigationModal,
  TableModalAddon,
  TableModalCommon,
  TableModalGameTableStats,
  TableModalMiniTourney,
  TableModalOpponent,
  TableModalRebuy,
  TableModalSettings,
  TableModalTheme,
  TableModalTopup,
  TableModalTourney,
  TableModalTourneyBreak,
  TableModalTourneyRebuy,
} from '../screens'

import { LobbyNavigator } from './lobby-navigator'
import { TableNavigator } from './table-navigator'
import { Storybook } from '../../storybook'

import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import config from '@config'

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
  HomeTourneys: undefined
  HomeTourneyBlindsModal: undefined
  HomeTourneyFilterModal: undefined
  TableNavigator: undefined
  TableModalAddon: undefined
  TableModalCommon: undefined
  TableModalGameTableStats: undefined
  TableModalMiniTourney: undefined
  TableModalOpponent: undefined
  TableModalRebuy: undefined
  TableModalSettings: undefined
  TableModalTheme: undefined
  TableModalTopup: undefined
  TableModalTourney: undefined
  TableModalTourneyBreak: undefined
  TableModalTourneyRebuy: undefined
  WebView: undefined
}

const Stack = createNativeStackNavigator<RootParamList>()

const baseModalOptions: NativeStackNavigationOptions = {
  stackPresentation: 'transparentModal',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
}

const fadeModalOptions: NativeStackNavigationOptions = {
  stackAnimation: 'fade',
  stackPresentation: 'transparentModal',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
}

const RootStack = observer(() => {
  const rootStore = useStores()

  // let initialRouteName1 = rootStore.isLoggedIn ? 'LobbyNavigator' : 'AppDebug'
  // if (!rootStore.isLoggedIn && rootStore.autoLogout) initialRouteName1 = 'GuestAutoLogout'

  return (
    <Stack.Navigator
      // initialRouteName={initialRouteName1}
      // initialRouteName={rootStore.autoLogout ? 'GuestAutoLogout' : (rootStore.isLoggedIn ? 'LobbyNavigator' : 'AppDebug')}
      screenOptions={{ headerShown: false }}
    >
      {!rootStore.isLoggedIn && rootStore.autoLogout && (
        <>
          {console.log('Rendering auto-logout screen')}
          <Stack.Screen name="GuestAutoLogout" component={GuestAutoLogout}/>
        </>
      )}

      {rootStore.isLoggedIn && (
        <Stack.Screen name="LobbyNavigator" component={LobbyNavigator}/>
      )}

      {!config.IS_RELEASE && (
        <>
          <Stack.Screen name="AppDebug" component={AppDebug}/>
          <Stack.Screen name="Storybook" component={Storybook}/>
        </>
      )}

      {!rootStore.isLoggedIn ? (
        <>
          <Stack.Screen name="GuestLoginUsername" component={GuestLoginUsername}/>
          <Stack.Screen name="GuestLoginPassword" component={GuestLoginPassword}/>
          <Stack.Screen name="GuestOneTimePassword" component={GuestOneTimePassword}/>
          <Stack.Screen name="GuestRegister" component={GuestRegister}/>
          <Stack.Screen name="GuestRegisterInvite" component={GuestRegisterInvite}/>
          <Stack.Screen name="GuestResetPassword" component={GuestResetPassword}/>
          <Stack.Screen name="GuestSplash" component={GuestSplash}/>
          <Stack.Screen name="GuestVerifyMobile" component={GuestVerifyMobile}/>
          <Stack.Screen name="GuestWelcome" component={GuestWelcome} options={{ stackAnimation: 'fade' }}/>
        </>
      ) : (
        <>
          <Stack.Screen name="HomeCashGames" component={HomeCashGames}/>
          <Stack.Screen name="HomeCashGamesFilterModal" component={HomeCashGamesFilterModal} options={baseModalOptions}/>
          <Stack.Screen name="HomeCashGamesItemModal" component={HomeCashGamesItemModal} options={baseModalOptions}/>
          <Stack.Screen name="HomeTourneys" component={HomeTourneys}/>
          <Stack.Screen name="HomeTourneyBlindsModal" component={HomeTourneyBlindsModal} options={baseModalOptions}/>
          <Stack.Screen name="HomeTourneyFilterModal" component={HomeTourneyFilterModal} options={baseModalOptions}/>
          <Stack.Screen name="HomeTourneyDetails" component={HomeTourneyDetails}/>
          <Stack.Screen name="HomeOpenFace" component={HomeOpenFace}/>
          <Stack.Screen name="HomeNavigationModal" component={HomeNavigationModal} options={fadeModalOptions}/>

          <Stack.Screen name="CashierMain" component={CashierMain}/>
          <Stack.Screen name="CashierAddCash" component={CashierAddCash}/>
          <Stack.Screen name="CashierTransactions" component={CashierTransactions}/>
          <Stack.Screen name="CashierTransferFunds" component={CashierTransferFunds}/>
          <Stack.Screen name="CashierVerifyAccount" component={CashierVerifyAccount}/>
          <Stack.Screen name="CashierWithdrawFunds" component={CashierWithdrawFunds}/>

          <Stack.Screen name="TableNavigator" component={TableNavigator}/>
          <Stack.Screen name="TableModalAddon" component={TableModalAddon}/>
          <Stack.Screen name="TableModalCommon" component={TableModalCommon}/>
          <Stack.Screen name="TableModalGameTableStats" component={TableModalGameTableStats}/>
          <Stack.Screen name="TableModalMiniTourney" component={TableModalMiniTourney}/>
          <Stack.Screen name="TableModalOpponent" component={TableModalOpponent}/>
          <Stack.Screen name="TableModalRebuy" component={TableModalRebuy}/>
          <Stack.Screen name="TableModalSettings" component={TableModalSettings}/>
          <Stack.Screen name="TableModalTheme" component={TableModalTheme}/>
          <Stack.Screen name="TableModalTopup" component={TableModalTopup}/>
          <Stack.Screen name="TableModalTourney" component={TableModalTourney}/>
          <Stack.Screen name="TableModalTourneyBreak" component={TableModalTourneyBreak}/>
          <Stack.Screen name="TableModalTourneyRebuy" component={TableModalTourneyRebuy}/>
        </>
      )}

      <Stack.Screen name="WebView" component={WebView}/>

    </Stack.Navigator>
  )
})

export const AppNavigator = React.forwardRef<NavigationContainerRef, Partial<React.ComponentProps<typeof NavigationContainer>>>((props, ref) => {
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
