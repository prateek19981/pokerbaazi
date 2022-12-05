import { MMKV } from 'react-native-mmkv'

import { Storage, Device } from '@utils'
import { config } from '@config'

export const setupDebuggingEnvironment = () => {

  if (Device.isDebug) {
    if (config.ENABLE_MMKV_STORAGE) {
      require('react-native-mmkv-flipper-plugin').initializeMMKVFlipper?.({ default: Storage.getStorage() as MMKV })
    }
    require('react-devtools-core').connectToDevTools?.({ host: "localhost", port: 8097 })
    require('react-native-performance-flipper-reporter').setupDefaultFlipperReporter()
    require('basil-ws-flipper')
    require('flipper-plugin-bridgespy-client')

  }

}
