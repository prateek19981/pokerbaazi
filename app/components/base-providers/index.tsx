import * as React from 'react'
import { Alert, Text } from 'react-native'
import { Device } from '@utils'

// 1. expo-facebook + expo-google-app-auth (do not need alert)
// - Works in Expo-Managed-workflow
// - Does NOT work in Bare-workflow
//
// 2. react-native-fbsdk + @react-native-community/google-signin (need alert for Expo/Managed mode)
// - Does NOT work in Expo-Managed-workflow
// - Work in Bare-workflow

let SupportedComponent
if (Device.isExpo) {
  SupportedComponent = require('./base-provider-expo').BaseProviderExpo
} else {
  SupportedComponent = require('./base-provider-bare').BaseProviderBare
}

export const BaseProvider = (props) => <SupportedComponent {...props}/>
