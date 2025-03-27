import 'expo-asset'
import * as React from 'react'
import { AppRegistry } from 'react-native'
import App from './app/app'
import { enableFreeze } from 'react-native-screens'
import { Device } from '@utils'

enableFreeze(true)

const RootComponent = App
if (Device.isDebug) {
  require('./app/services/debugging').setupDebuggingEnvironment()
}

const ExpoWrapper = () => <RootComponent />

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in the Expo client or in a native build,
// the environment is set up appropriately
AppRegistry.registerComponent('PokerBaazi', () => ExpoWrapper)
export default ExpoWrapper