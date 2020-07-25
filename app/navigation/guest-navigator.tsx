import React from 'react'
import {createNativeStackNavigator} from 'react-native-screens/native-stack'

import {LoginHomeScreen, LoginScreen, RegisterCodeScreen, RegisterScreen,} from '../screens'

export type GuestParamList = {
  LoginWelcome: undefined
  Login: undefined
  Register: undefined
  RegisterCode: undefined
}

const GuestStackNavigator = createNativeStackNavigator<GuestParamList>()

export function GuestNavigator() {
  return (
    <GuestStackNavigator.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#041B67',
        },
        headerTintColor: '#FFF',
        headerBackTitleVisible: false,
      }}
    >
      <GuestStackNavigator.Screen name="LoginWelcome" component={LoginHomeScreen} options={{headerShown: false}}/>
      <GuestStackNavigator.Screen name="Login" component={LoginScreen}/>
      <GuestStackNavigator.Screen name="Register" component={RegisterScreen}/>
      <GuestStackNavigator.Screen name="RegisterCode" component={RegisterCodeScreen}/>
    </GuestStackNavigator.Navigator>
  )
}
