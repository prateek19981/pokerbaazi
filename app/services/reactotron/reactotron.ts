import Tron from 'reactotron-react-native'
import { mst } from 'reactotron-mst'

import { Device, RootNavigation, Storage } from '@utils'
import { RootStore } from '@models'

import { DEFAULT_REACTOTRON_CONFIG, ReactotronConfig } from './reactotron-config'
import { Logger } from '@baazi-games/rn-services-logger'
import { MultiCallback, MultiGetCallback } from '@react-native-async-storage/async-storage/src/types'

function createPromise(getValue: () => any, callback?: any): Promise<any> {
  return new Promise((resolve, reject) => {
    try {
      const value = getValue()
      callback?.(null, value)
      resolve(value)
    } catch (err) {
      callback?.(err)
      reject(err)
    }
  })
}

function createPromiseAll(promises: Promise<any>[], callback?: MultiCallback | MultiGetCallback, processResult?: any): Promise<any> {
  return Promise.all(promises).then(
    (result) => {
      const value = processResult?.(result) ?? null
      callback?.(null, value)
      return Promise.resolve(value)
    },
    (errors) => {
      callback?.(errors)
      return Promise.reject(errors)
    }
  )
}
// Teach TypeScript about the bad things we want to do.
declare global {
  interface Console {
    /**
     * Hey, it's Reactotron if we're in dev, and no-ops if we're in prod.
     */
    tron: typeof Tron
  }
}

/**
 * You'll probably never use the service like this since we hang the Reactotron
 * instance off of `Logger.tron`. This is only to be consistent with the other
 * services.
 */
export class Reactotron {
  config: ReactotronConfig
  asyncStorage: any

  /**
   * Create the Reactotron service.
   *
   * @param config the configuration
   */
  constructor(config: ReactotronConfig = DEFAULT_REACTOTRON_CONFIG) {
    // merge the passed in config with some defaults
    this.config = {
      host: 'localhost',
      useAsyncStorage: true,
      ...config,
      state: {
        initial: false,
        snapshots: false,
        ...(config && config.state),
      },
    }
  }

  private setUpAsyncStorage = () => {
    const localStorage = Storage.getStorage()

    this.asyncStorage = {

      /**
       * Fetches `key` value.
       */
      getItem: (key, callback) => {
        return createPromise(() => localStorage.getString(key), callback)
      },

      /**
       * Sets `value` for `key`.
       */
      setItem: (key, value, callback) => {
        return createPromise(() => localStorage.set(key, value), callback)
      },

      /**
       * Removes a `key`
       */
      removeItem: (key, callback) => {
        return createPromise(() => localStorage.delete(key), callback)
      },

      /**
       * Merges existing value with input value, assuming they are stringified JSON.
       */
      mergeItem: (key, value, callback) => {
        return createPromise(() => null, callback)
      },

      /**
       * Erases *all* AsyncStorage for the domain.
       */
      clear: (callback) => {
        return createPromise(() => localStorage.clearAll(), callback)
      },

      /**
       * Gets *all* keys known to the app, for all callers, libraries, etc.
       */
      getAllKeys: (callback) => {
        return createPromise(() => localStorage.getAllKeys(), callback)
      },

      /**
       * (stub) Flushes any pending requests using a single batch call to get the data.
       */
      flushGetRequests: () => undefined,

      /**
       * multiGet resolves to an array of key-value pair arrays that matches the
       * input format of multiSet.
       *
       *   multiGet(['k1', 'k2']) -> [['k1', 'val1'], ['k2', 'val2']]
       */
      multiGet: (keys, callback) => {
        const promises = keys.map((key) => localStorage.getString(key))
        const processResult = (result: string[]) =>
          result.map((value, i) => [keys[i], value])
        return createPromiseAll(promises, callback, processResult)
      },

      /**
       * Takes an array of key-value array pairs.
       *   multiSet([['k1', 'val1'], ['k2', 'val2']])
       */
      multiSet: (keyValuePairs, callback) => {
        const promises = keyValuePairs.map((item) => localStorage.set(item[0], item[1]))
        return createPromiseAll(promises, callback)
      },

      /**
       * Delete all the keys in the `keys` array.
       */
      multiRemove: (keys, callback) => {
        const promises = keys.map((key) => localStorage.delete(key))
        return createPromiseAll(promises, callback)
      },

      /**
       * Takes an array of key-value array pairs and merges them with existing
       * values, assuming they are stringified JSON.
       *
       *   multiMerge([['k1', 'val1'], ['k2', 'val2']])
       */
      multiMerge: (keyValuePairs, callback) => {
        return createPromiseAll(keyValuePairs.map(() => null), callback)
      },
    }

    Tron.setAsyncStorageHandler(this.asyncStorage)

  }

  private setupMSTStore(rootStore) {
    // ignore some chatty `mobx-state-tree` actions
    const RX = /postProcessSnapshot|@APPLY_SNAPSHOT/
    // hookup mobx-state-tree middleware
    Tron.use(mst({ filter: event => RX.test(event.name) === false }))

    Tron.trackMstNode(rootStore)
  }

  private setupCommands() {

    // Prevent registering custom commands twice and therefore
    // getting Logger warnings from Reactotron.
    //

    if (!Tron['customCommands'].length) {
      Tron.onCustomCommand({
        title: 'Reset Root Store',
        description: 'Resets the MST store',
        command: 'resetStore',
        handler: async () => {
          Logger.tron.log('resetting store')
          await Storage.clear()
        },
      })

      Tron.onCustomCommand({
        title: 'Reset Navigation State',
        description: 'Resets the navigation state',
        command: 'resetNavigation',
        handler: () => {
          Logger.tron.log('resetting navigation state')
          RootNavigation.resetRoot({ routes: [] })
        },
      })

      Tron.onCustomCommand({
        title: 'Go Back',
        description: 'Goes back',
        command: 'goBack',
        handler: () => {
          Logger.tron.log('Going back')
          RootNavigation.goBack()
        },
      })
    }

  }

  /**
   * Configure reactotron based on the config settings passed in, then connect if we need to.
   */
  async setup(rootStore: RootStore) {
    // only run this in dev... metro bundler will ignore this block: 🎉
    if (Device.isDebug) {
      const config = {
        name: this.config.name || require('../../../package.json').name,
        host: this.config.host,
      }
      this.config.useMSTStore && this.setupMSTStore(rootStore)
      this.config.useAsyncStorage && this.setUpAsyncStorage()
      this.setupCommands()
      // configure reactotron
      Tron
        .configure(config)
        .useReactNative({})
        .connect()

      // clear if we should
      if (this.config.clearOnLoad) {
        Tron.clear()
      }
    }
  }

}
