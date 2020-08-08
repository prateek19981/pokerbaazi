/**
 * The root navigator is used to switch between major navigation flows of your app.
 * Generally speaking, it will contain an auth flow (registration, login, forgot password)
 * and a "main" flow (which is contained in your PrimaryNavigator) which the user
 * will use once logged in.
 */
import React from 'react'
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native'
import { createNativeStackNavigator } from 'react-native-screens/native-stack'

import {
  CashierAddCashScreen,
  CashierTransactionsScreen,
  CashierVerificationScreen,
  CashierWithdrawScreen,
  GuestLoginScreen,
  GuestRegisterCodeScreen,
  GuestRegisterScreen,
  GuestWelcomeScreen,
  LobbyCashGamesScreen,
  LoginPassword,
  LoginUsername,
  LobbyCashGamesFilterModal,
  LobbyCashGamesModal,
  StartScreen,
  TourneysListItemModal,
  TourneysListSatelliteModal,
  TourneysListScreen,
  TourneysDetailsScreen,
  ModalScreen,
  WebviewScreen,
  LobbyTournament,
  TournamentFilterModal,
  TourneyDetailsModalScreen,
  BlindStructureModalScreen,
} from '../screens'

import { colors } from '../theme'
import { AvatarIcon } from '../components'

import { LobbyNavigator } from './lobby-navigator'
import { observer } from 'mobx-react-lite'
import { useStores } from '../models'
import { StorybookRoot } from '../../storybook'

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
  Start: undefined
  Tests: undefined
  Storybook: undefined
  Services: undefined

  GuestWelcome: undefined
  GuestLogin: undefined
  GuestRegister: undefined
  GuestRegisterCode: undefined

  LobbyStack: undefined
  LobbyCashGames: undefined
  LobbyCashGamesFilterModal: undefined
  LobbyCashGamesModal: undefined

  CashierAddCash: undefined
  CashierWithdraw: undefined
  CashierVerification: undefined
  CashierTransactions: undefined

  TourneysList: undefined
  TourneysListItem: undefined
  TourneysListSatellite: undefined
  TourneysDetails: undefined
  TournamentFilterModal: undefined

  ScreenLoginCredentials: undefined
  ScreenLoginPassword: undefined
  LoginUsername: undefined
  LoginPassword: undefined

  Modal: undefined
  Webview: undefined
  LobbyTournament: undefined

  TourneyDetailsModal: undefined
  BlindStructureModal: undefined
}

const sideLeft = () => <AvatarIcon icon="avatar-1" />

const Stack = createNativeStackNavigator<RootParamList>()

const RootStack = observer(() => {
  const rootStore = useStores()

  return (
    <Stack.Navigator
      initialRouteName={rootStore.isLoggedIn ? 'Storybook' : 'Start'}
      screenOptions={{ headerShown: false }}
    >
      {!rootStore.isLoggedIn ? (
        <>
          <Stack.Screen name="Start" component={StartScreen} />
          <Stack.Screen name="Storybook" component={StorybookRoot} />
          <Stack.Screen name="Webview" component={WebviewScreen} options={{ headerShown: true }} />
          {/* <Stack.Screenname="Tests" component={TestsScreen}/> */}
          <Stack.Screen
            name="LoginUsername"
            options={{ headerShown: false }}
            component={LoginUsername}
          />
          <Stack.Screen
            name="LoginPassword"
            options={{ headerShown: false }}
            component={LoginPassword}
          />

          <Stack.Screen name="GuestWelcome" component={GuestWelcomeScreen} />
          <Stack.Screen name="GuestLogin" component={GuestLoginScreen} />
          <Stack.Screen name="GuestRegister" component={GuestRegisterScreen} />
          <Stack.Screen name="GuestRegisterCode" component={GuestRegisterCodeScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Storybook" component={StorybookRoot} />
          <Stack.Screen name="LobbyStack" component={LobbyNavigator} />
          <Stack.Screen name="Webview" component={WebviewScreen} options={{ headerShown: true }} />
          <Stack.Screen name="LobbyCashGames" component={LobbyCashGamesScreen} />
          <Stack.Screen name="TourneysList" component={TourneysListScreen} />
          <Stack.Screen name="TourneysListItem" component={TourneysListItemModal} />
          <Stack.Screen name="TourneysListSatellite" component={TourneysListSatelliteModal} />
          <Stack.Screen name="TourneysDetails" component={TourneysDetailsScreen} />
          <Stack.Screen name="LobbyTournament" component={LobbyTournament} />
          <Stack.Screen name="TourneyDetailsModal" component={TourneyDetailsModalScreen} />
          <Stack.Screen name="BlindStructureModal" component={BlindStructureModalScreen} />

          <Stack.Screen name="CashierAddCash" component={CashierAddCashScreen} />
          <Stack.Screen name="CashierWithdraw" component={CashierWithdrawScreen} />
          <Stack.Screen name="CashierVerification" component={CashierVerificationScreen} />
          <Stack.Screen name="CashierTransactions" component={CashierTransactionsScreen} />

          <Stack.Screen
            name="LobbyCashGamesFilterModal"
            options={{
              stackPresentation: 'formSheet',
              contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0)' },
            }}
            component={LobbyCashGamesFilterModal}
          />
          <Stack.Screen
            name="LobbyCashGamesModal"
            options={{
              stackPresentation: 'formSheet',
              contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0)' },
            }}
            component={LobbyCashGamesModal}
          />

          <Stack.Screen
            name="TournamentFilterModal"
            options={{
              stackPresentation: 'formSheet',
              contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0)' },
            }}
            component={TournamentFilterModal}
          />

          <Stack.Screen
            name="Modal"
            component={ModalScreen}
            options={{
              stackAnimation: 'fade',
              stackPresentation: 'transparentModal',
              contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
            }}
          />
        </>
      )}
    </Stack.Navigator>
  )
})

export const RootNavigator = React.forwardRef<
  NavigationContainerRef,
  Partial<React.ComponentProps<typeof NavigationContainer>>
>((props, ref) => {
  return (
    <NavigationContainer {...props} ref={ref}>
      <RootStack />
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
const exitRoutes = ['start', 'tests', 'storybook']
export const canExit = (routeName: string) => exitRoutes.includes(routeName)
