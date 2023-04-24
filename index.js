import { AppRegistry } from 'react-native'
import App from './App'
import { enableFreeze } from 'react-native-screens'

enableFreeze(true)
// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in the Expo client or in a native build,
// the environment is set up appropriately
AppRegistry.registerComponent('PokerBaazi', () => App)
