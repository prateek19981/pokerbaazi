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
  PokerModalMiniTourney,
  PokerModalOpponent,
  PokerModalRebuy,
  PokerModalSettings,
  PokerModalTheme,
  PokerModalTopup,
  PokerModalTourney,
  PokerModalTourneyBreak,
  TourneySatelliteListing,
} from '../screens'

import { LobbyNavigator } from './lobby-navigator'
import { TableNavigator } from './table-navigator'
import { Storybook } from '../../storybook'

import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import config from '@config'
import { Device } from '@utils'
import { View } from 'react-native'
import { colors } from '@theme'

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
  TableNavigator: undefined
  PokerModalAddon: undefined
  PokerModalCommon: undefined
  PokerModalGameTableStats: undefined
  PokerModalMiniTourney: undefined
  PokerModalOpponent: undefined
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
  const authDetails = store.AuthDetails
  const navigationState = navigation.dangerouslyGetState()
  const route = navigationState.routes[navigationState.index]
  const begin = config.IS_RELEASE ? 'GuestLoginUsername' : 'AppDebug'

  ;[
    (authDetails.isLoggedIn && [begin, 'InitialRoute'].includes(route.name) && 'LobbyNavigator') ||
    (authDetails.autoLogout && 'GuestAutoLogout') ||
    (route.name === 'InitialRoute' && begin),
  ].forEach(redirect => redirect && navigation.navigate(redirect))

  return null
})

const RootStack = observer(() => {
  const store = useStores()
  const authDetails = store.AuthDetails

  return (
    <Stack.Navigator initialRouteName={'InitialRoute'} screenOptions={{ headerShown: false }}>
      <Stack.Screen name="InitialRoute" component={InitialRoute}/>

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
          <Stack.Screen name="TableNavigator" component={TableNavigator} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalAddon" component={PokerModalAddon} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalCommon" component={PokerModalCommon} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalGameTableStats" component={PokerModalGameTableStats} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalMiniTourney" component={PokerModalMiniTourney} options={mainScreenConfig}/>
          <Stack.Screen name="PokerModalOpponent" component={PokerModalOpponent} options={mainScreenConfig}/>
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

const NavigationWrapper = { flex: 1, backgroundColor: colors.palette.greyF2 }

export const AppNavigator = React.forwardRef<NavigationContainerRef,
  Partial<React.ComponentProps<typeof NavigationContainer>>>((props, ref) => {
    return (
      <View style={NavigationWrapper}>
        <NavigationContainer {...props} ref={ref}>
          <RootStack/>
        </NavigationContainer>
      </View>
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
