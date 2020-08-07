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
  GuestLoginScreen,
  GuestRegisterCodeScreen,
  GuestRegisterScreen,
  GuestWelcomeScreen,
  LoginPassword,
  LoginUsername,
  StartScreen,
} from '../screens'

import { StorybookRoot } from '../../storybook'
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
export type LoginParamList = {
  Start: undefined
  Tests: undefined

  LoginUsername: undefined
  LoginPassword: undefined

  Storybook: undefined
  GuestWelcome: undefined
  GuestLogin: undefined
  GuestRegister: undefined
  GuestRegisterCode: undefined
}

const Stack = createNativeStackNavigator<LoginParamList>()

const LoginStack = () => {
  const rootStore = useStores()

  return (
    <Stack.Navigator initialRouteName="Start" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Start" component={StartScreen} />
      <Stack.Screen name="Storybook" component={StorybookRoot} />
      {/* <Stack.Screen name="Tests" component={TestsScreen}/> */}
      <Stack.Screen name="LoginUsername" component={LoginUsername} />
      <Stack.Screen name="LoginPassword" component={LoginPassword} />

      <Stack.Screen name="GuestWelcome" component={GuestWelcomeScreen} />
      <Stack.Screen name="GuestLogin" component={GuestLoginScreen} />
      <Stack.Screen name="GuestRegister" component={GuestRegisterScreen} />
      <Stack.Screen name="GuestRegisterCode" component={GuestRegisterCodeScreen} />
    </Stack.Navigator>
  )
}

export const LoginNavigator = React.forwardRef<
  NavigationContainerRef,
  Partial<React.ComponentProps<typeof NavigationContainer>>
>((props, ref) => {
  return (
    <NavigationContainer {...props} ref={ref}>
      <LoginStack />
    </NavigationContainer>
  )
})

LoginNavigator.displayName = 'LoginNavigator'
