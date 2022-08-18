import Tron from 'reactotron-react-native'
import { mst } from 'reactotron-mst'

import { Device, RootNavigation, Storage } from '@utils'
import { RootStore } from '@models'

import { DEFAULT_REACTOTRON_CONFIG, ReactotronConfig } from './reactotron-config'
import { Logger } from '@baazi-games/rn-services-logger'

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
      // configure reactotron
      Tron.configure({
        name: this.config.name || require('../../../package.json').name,
        host: this.config.host,
      })

      // eslint-disable-next-line react-hooks/rules-of-hooks
      Tron.useReactNative({})

      this.setupMSTStore(rootStore)

      // connect to the app
      Tron.connect()

      this.setupCommands()

      // clear if we should
      if (this.config.clearOnLoad) {
        Tron.clear()
      }
    }
  }

}
