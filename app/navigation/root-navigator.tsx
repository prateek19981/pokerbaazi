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
  AppUpdate,
  CashierAddCash,
  CashierTransactions,
  CashierTransferFunds,
  CashierVerifyAccount,
  CashierWithdrawFunds,
  GuestLoginPassword,
  GuestLoginUsername,
  GuestOneTimePassword,
  GuestRegister,
  GuestRegisterInvite,
  GuestResetPassword,
  GuestSplash,
  GuestVerifyMobile,
  GuestWelcome,
  MainCashGames,
  MainCashGamesFilterModal,
  MainCashGamesItemModal,
  MainNavigationModal,
  MainOpenFace,
  MainTourneyDetails,
  MainTourneys,
  MainTourneyBlindsModal,
  MainTourneyFilterModal,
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
  WebViewScreen,
} from '../screens'

import { LobbyNavigator } from './lobby-navigator'

import { StorybookRoot } from '../../storybook/storybook'
import { observer } from 'mobx-react-lite'
import { useStores } from '../models'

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
  AppUpdate: undefined
  Storybook: undefined
  CashierAddCash: undefined
  CashierTransactions: undefined
  CashierTransferFunds: undefined
  CashierVerifyAccount: undefined
  CashierWithdrawFunds: undefined
  GuestLoginPassword: undefined
  GuestLoginUsername: undefined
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
  MainCashGames: undefined
  MainCashGamesFilterModal: undefined
  MainCashGamesItemModal: undefined
  MainNavigationModal: undefined
  MainOpenFace: undefined
  MainTourneyDetails: undefined
  MainTourneys: undefined
  MainTourneyBlindsModal: undefined
  MainTourneyFilterModal: undefined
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

const transparentModalOptions: NativeStackNavigationOptions = {
  stackAnimation: 'fade',
  stackPresentation: 'transparentModal',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
}

const regularModalOptions: NativeStackNavigationOptions = {
  stackPresentation: 'formSheet',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0)' },
}

const RootStack = observer(() => {
  const rootStore = useStores()

  return (
    <Stack.Navigator
      initialRouteName={rootStore.isLoggedIn ? 'LobbyNavigator' : 'AppDebug'}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="GuestSplash" component={GuestSplash}/>
      <Stack.Screen name="GuestLoginPassword" component={GuestLoginPassword}/>
      <Stack.Screen name="GuestLoginUsername" component={GuestLoginUsername}/>
      <Stack.Screen name="GuestOneTimePassword" component={GuestOneTimePassword}/>
      <Stack.Screen name="GuestRegister" component={GuestRegister}/>
      <Stack.Screen name="GuestRegisterInvite" component={GuestRegisterInvite}/>
      <Stack.Screen name="GuestResetPassword" component={GuestResetPassword}/>
      {/*<Stack.Screen name="GuestSplash" component={GuestSplash}/>*/}
      <Stack.Screen name="GuestVerifyMobile" component={GuestVerifyMobile}/>
      <Stack.Screen options={{ stackAnimation: 'fade'}} name="GuestWelcome" component={GuestWelcome}/>



      <Stack.Screen name="AppDebug" component={AppDebug}/>
      <Stack.Screen name="AppUpdate" component={AppUpdate}/>
      <Stack.Screen name="Storybook" component={StorybookRoot}/>
      <Stack.Screen name="WebView" component={WebViewScreen}/>

      {!rootStore.isLoggedIn ? (
        <>
          {/*<Stack.Screen name="GuestLoginPassword" component={GuestLoginPassword}/>*/}
          {/*<Stack.Screen name="GuestLoginUsername" component={GuestLoginUsername}/>*/}
          {/*<Stack.Screen name="GuestOneTimePassword" component={GuestOneTimePassword}/>*/}
          {/*<Stack.Screen name="GuestRegister" component={GuestRegister}/>*/}
          {/*<Stack.Screen name="GuestRegisterInvite" component={GuestRegisterInvite}/>*/}
          {/*<Stack.Screen name="GuestResetPassword" component={GuestResetPassword}/>*/}
          {/*<Stack.Screen name="GuestSplash" component={GuestSplash}/>*/}
          {/*<Stack.Screen name="GuestVerifyMobile" component={GuestVerifyMobile}/>*/}
          {/*<Stack.Screen name="GuestWelcome" component={GuestWelcome}/>*/}
        </>
      ) : (
        <>
          <Stack.Screen name="LobbyNavigator" component={LobbyNavigator}/>

          <Stack.Screen name="MainCashGames" component={MainCashGames}/>
          <Stack.Screen name="MainOpenFace" component={MainOpenFace}/>
          <Stack.Screen name="MainTourneyDetails" component={MainTourneyDetails}/>
          <Stack.Screen name="MainTourneys" component={MainTourneys}/>
          <Stack.Screen name="MainNavigationModal" component={MainNavigationModal} options={transparentModalOptions}/>

          <Stack.Screen name="CashierAddCash" component={CashierAddCash}/>
          <Stack.Screen name="CashierTransactions" component={CashierTransactions}/>
          <Stack.Screen name="CashierTransferFunds" component={CashierTransferFunds}/>
          <Stack.Screen name="CashierVerifyAccount" component={CashierVerifyAccount}/>
          <Stack.Screen name="CashierWithdrawFunds" component={CashierWithdrawFunds}/>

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

          <Stack.Screen name="MainCashGamesFilterModal" component={MainCashGamesFilterModal} options={regularModalOptions}/>
          <Stack.Screen name="MainCashGamesItemModal" component={MainCashGamesItemModal} options={regularModalOptions}/>
          <Stack.Screen name="MainTourneyBlindsModal" component={MainTourneyBlindsModal} options={regularModalOptions}/>
          <Stack.Screen name="MainTourneyFilterModal" component={MainTourneyFilterModal} options={regularModalOptions}/>

        </>
      )}
    </Stack.Navigator>
  )
})

export const RootNavigator = React.forwardRef<NavigationContainerRef,
  Partial<React.ComponentProps<typeof NavigationContainer>>>((props, ref) => {
    return (
      <NavigationContainer {...props} ref={ref}>
        <RootStack/>
      </NavigationContainer>
    )
  })

RootNavigator.displayName = 'RootNavigator'

/**
 * A list of routes from which we're allowed to leave the app when
 * the user presses the back button on Android.
 *
 * Anything not on this list will be a standard `back` action in
 * react-navigation.
 *
 * `canExit` is used in ./app/app.tsx in the `useBackButtonHandler` hook.
 */
const exitRoutes = ['AppDebug', 'LobbyNavigator']
export const canExit = (routeName: string) => exitRoutes.includes(routeName)
