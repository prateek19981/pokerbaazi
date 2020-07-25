/**
 * The root navigator is used to switch between major navigation flows of your app.
 * Generally speaking, it will contain an auth flow (registration, login, forgot password)
 * and a "main" flow (which is contained in your PrimaryNavigator) which the user
 * will use once logged in.
 */
import React from 'react'
import {StatusBar} from 'react-native'
import {NavigationContainer, NavigationContainerRef} from '@react-navigation/native'
import {createNativeStackNavigator} from 'react-native-screens/native-stack'
import {PrimaryNavigator} from './primary-navigator'
import {GuestNavigator} from './guest-navigator'
import {StartScreen, TestsScreen} from "../screens";
import {StorybookRoot} from '../../storybook'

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
  PrimaryStack: undefined
  GuestStack: undefined
}

const Stack = createNativeStackNavigator<RootParamList>()

const isLoggedIn = true

const RootStack = () => {
  return (
    <>
      <StatusBar
        barStyle="light-content"
        hidden={false}
        backgroundColor="#061853"
        translucent={true}
        networkActivityIndicatorVisible={true}
      />


      <Stack.Navigator screenOptions={{headerShown: false, gestureEnabled: true}}>

        <Stack.Screen name="Start" component={StartScreen}/>
        <Stack.Screen name="Tests" component={TestsScreen}/>
        <Stack.Screen name="Storybook" component={StorybookRoot}/>

        {/*{isLoggedIn ? (*/}
        <Stack.Screen name="PrimaryStack" component={PrimaryNavigator}/>
        {/*) : (*/}
        <Stack.Screen name="GuestStack" component={GuestNavigator}/>
        {/*)}*/}
      </Stack.Navigator>

      {/*<Stack.Navigator*/}
      {/*  screenOptions={{*/}
      {/*    headerShown: false,*/}
      {/*    gestureEnabled: true,*/}
      {/*  }}*/}
      {/*>*/}
      {/*  <Stack.Screen*/}
      {/*    name="primaryStack"*/}
      {/*    component={PrimaryNavigator}*/}
      {/*    options={{*/}
      {/*      headerShown: false,*/}
      {/*    }}*/}
      {/*  />*/}
      {/*</Stack.Navigator>*/}
    </>
  )
}

export const RootNavigator = React.forwardRef<NavigationContainerRef,
  Partial<React.ComponentProps<typeof NavigationContainer>>>((props, ref) => {
  return (
    <NavigationContainer {...props} ref={ref}>
      <RootStack/>
    </NavigationContainer>
  )
})

RootNavigator.displayName = 'RootNavigator'
