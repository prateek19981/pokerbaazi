/**
 * This is the navigator you will modify to display the logged-in screens of your app.
 * You can use RootNavigator to also display an auth flow or other user flows.
 *
 * You'll likely spend most of your time in this file.
 */
import React from 'react'
import {StatusBar} from 'react-native'
import {createNativeStackNavigator} from 'react-native-screens/native-stack'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import device from './../utils/device'

import {
  AddCashScreen,
  CashGamesFilterModal,
  CashGamesListModal,
  CashGamesScreen,
  CashierHomeScreen,
  MainLobbyScreen,
  MyTransactionScreen,
  SatellitesScreen,
  StubScreen,
  TournamentsDetailsScreen,
  TournamentsScreen,
  VerifyAccountScreen,
  WithdrawScreen,
} from '../screens'

/**
 * This type allows TypeScript to know what routes are defined in this navigator
 * as well as what properties (if any) they might take when navigating to them.
 *
 * If no params are allowed, pass through `undefined`. Generally speaking, we
 * recommend using your MobX-State-Tree store(s) to keep application state
 * rather than passing state through navigation params.
 *
 * For more information, see this documentation:
 *   https://reactnavigation.org/docs/params/
 *   https://reactnavigation.org/docs/typescript#type-checking-the-navigator
 */
export type PrimaryParamList = {
  Home: undefined
  CashGames: undefined
  GameModals: undefined
  Tournaments: undefined
}

// Documentation: https://reactnavigation.org/docs/stack-navigator/
const PrimaryStackStack = createNativeStackNavigator<PrimaryParamList>()
const AppTab = createBottomTabNavigator()
const LobbyStackNavigator = createNativeStackNavigator()
const GamesModalStackNavigator = createNativeStackNavigator()
const CashierStackNavigator = createNativeStackNavigator()
const RewardsStackNavigator = createNativeStackNavigator()
const ExploreStackNavigator = createNativeStackNavigator()
const MoreStackNavigator = createNativeStackNavigator()

function MoreStack() {
  return (
    <MoreStackNavigator.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#041B67',
        },
        headerTintColor: '#FFF',
      }}
    >
      <MoreStackNavigator.Screen name="Explore" component={StubScreen}/>
    </MoreStackNavigator.Navigator>
  )
}

function ExploreStack() {
  return (
    <ExploreStackNavigator.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#041B67',
        },
        headerTintColor: '#FFF',
      }}
    >
      <ExploreStackNavigator.Screen name="Explore" component={StubScreen}/>
    </ExploreStackNavigator.Navigator>
  )
}

function RewardsStack() {
  return (
    <RewardsStackNavigator.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#041B67',
        },
        headerTintColor: '#FFF',
      }}
    >
      <RewardsStackNavigator.Screen name="Rewards" component={StubScreen}/>
    </RewardsStackNavigator.Navigator>
  )
}

function CashierStack() {
  return (
    <CashierStackNavigator.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#041B67',
        },
        headerTintColor: '#FFF',
        headerCenter: () => null,
        headerRight: () => null,
        headerBackTitleVisible: false,
      }}
    >
      <CashierStackNavigator.Screen name="Cashier" component={CashierHomeScreen}/>
      <CashierStackNavigator.Screen name="Add Cash" component={AddCashScreen}/>
      <CashierStackNavigator.Screen name="Withdraw" component={WithdrawScreen}/>
      <CashierStackNavigator.Screen name="Verify Account" component={VerifyAccountScreen}/>
      <CashierStackNavigator.Screen name="My Transactions" component={MyTransactionScreen}/>
    </CashierStackNavigator.Navigator>
  )
}

function GamesModalStack({navigation}) {
  return (
    <GamesModalStackNavigator.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#041B67',
        },
        headerTintColor: '#FFF',
        gestureEnabled: false,
        headerBackTitleVisible: false,
      }}
    >
      <GamesModalStackNavigator.Screen name="Filters" component={CashGamesFilterModal}/>
      <GamesModalStackNavigator.Screen name="Cash Games Listing" component={CashGamesListModal}/>
      <GamesModalStackNavigator.Screen name="Tournament Details" component={TournamentsDetailsScreen}/>
      <GamesModalStackNavigator.Screen name="Satellites" component={SatellitesScreen}/>
    </GamesModalStackNavigator.Navigator>
  )
}

function LobbyStack({navigation}) {
  return (
    <LobbyStackNavigator.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#041B67',
        },
        headerTintColor: '#FFF',
        headerBackTitleVisible: false,
      }}
    >
      <LobbyStackNavigator.Screen name="MainLobby" component={MainLobbyScreen} options={{title: '',}}/>
    </LobbyStackNavigator.Navigator>
  )
}

function HomeStack() {
  return (
    <AppTab.Navigator
      tabBarOptions={{
        activeTintColor: '#041B67',
        inactiveTintColor: 'gray',
        allowFontScaling: false,
        // We hide action bar on Android, but our bottom tabs is thinking that
        // action bar is still there, so we need to suppress notches on Android.
        safeAreaInsets: {bottom: device.isIOS ? null : 0},
      }}
    >
      <AppTab.Screen name="Home" component={LobbyStack}/>
      <AppTab.Screen name="Rewards" component={RewardsStack}/>
      <AppTab.Screen name="Explore" component={ExploreStack}/>
      <AppTab.Screen name="Cashier" component={CashierStack}/>
      <AppTab.Screen name="More" component={MoreStack}/>
    </AppTab.Navigator>
  )
}

export function PrimaryNavigator() {
  return (
    <>
      <StatusBar
        barStyle="light-content"
        hidden={false}
        backgroundColor="#061853"
        translucent={true}
        networkActivityIndicatorVisible={true}
      />
      <PrimaryStackStack.Navigator
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
        }}
      >
        <PrimaryStackStack.Screen name="Home" component={HomeStack}/>
        <PrimaryStackStack.Screen name="CashGames" component={CashGamesScreen}/>
        <PrimaryStackStack.Screen name="GameModals" component={GamesModalStack}
                                  options={{headerShown: false, stackPresentation: 'modal',}}/>
        <PrimaryStackStack.Screen name="Tournaments" component={TournamentsScreen}/>
      </PrimaryStackStack.Navigator>
    </>
  )
}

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
