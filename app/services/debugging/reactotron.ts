import RealReactotron from "reactotron-react-native"

import { Storage } from "@baazi-games/rn-utils-storage"

const AsyncStorage: any = {
  getItem: Storage.loadString,
  setItem: Storage.saveString,
  removeItem: Storage.remove,
  clear: Storage.clear,
  getAllKeys: Storage.getAllKeys
}

export const Reactotron = {

  setup: () => {
    RealReactotron.setAsyncStorageHandler(AsyncStorage)
      .configure({ name: "PokerBaazi", })
      .useReactNative({
        // asyncStorage: false, // there are more options to the async storage.
        networking: {
          // optionally, you can turn it off with false.
          ignoreUrls: /symbolicate/,
        },
        editor: false, // there are more options to editor
        errors: { veto: () => false }, // or turn it off with false
        overlay: false, // just turning off overlay
      })
      .connect()
  }
}
