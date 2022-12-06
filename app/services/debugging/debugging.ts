import { Storage, Device } from '@utils'

export const setupDebuggingEnvironment = () => {

  if (Device.isDebug) {
    require('react-native-mmkv-flipper-plugin').initializeMMKVFlipper?.({ default: Storage.MMKVStorage })
    require('react-devtools-core').connectToDevTools?.({ host: "localhost", port: 8097 })
    require('react-native-performance-flipper-reporter').setupDefaultFlipperReporter()
    require('basil-ws-flipper')
    require('flipper-plugin-bridgespy-client')
  }
}
