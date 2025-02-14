import { config } from '@config'
import { EVENT_CONSTANTS, ErrorHandler, Logger } from '@services'
import { Centrifuge, Subscription } from 'centrifuge'
import { StoreRef } from '@models'

// SERVICE CONSTANTS
export const CENTRIFUGE_EVENT_NAMES = {
  [EVENT_CONSTANTS.CURRENT_LEADERBOARD_RANK]: 'current_leaderboard_rank_v2:LB#',
  [EVENT_CONSTANTS.JOIN_TABLE]: 'client-join_table:LB#',
  [EVENT_CONSTANTS.ALL_ACTIVE_LB_DATA]: 'client-all_active_lb_data:LB#',
  [EVENT_CONSTANTS.CURRENT_LEADERBOARD_STATS]: 'current_leaderboard_stats_v2:LB#',
  [EVENT_CONSTANTS.JOIN_TABLE_OFC]: 'client-join_table_ofc:OFC#',
  [EVENT_CONSTANTS.CURRENT_OFC_STATS]: 'current_ofc_stats:OFC#',
  [EVENT_CONSTANTS.MY_MISSION_EARNED_COINS]: 'my_mission_earned_coins:PT#'
}

const CONNECTION_STATES = {
  CONNECTED: 'connected',
  CONNECTING: 'connecting',
  DISCONNECTED: 'disconnected',
  CLOSED: 'closed'
}

interface CentrifugeServiceType {
  centrifuge: Centrifuge | null
  events: { [key: string]: Subscription }

  connect(): Promise<void>
  subscribeEvents(callback: FunctionType): void
  subscribeSecondaryEvent:  (channelName: string, callback: FunctionType) => void
  subscribeEvent(eventName: string, channel?: string): Promise<void>
  unsubscribeEvent(eventName: string, channel?: string): Promise<void>
  unsubscribeAllEvents(): Promise<void>
  disconnect(): Promise<void>
  sendEvent(eventName: string, payload: any): Promise<void>
  subscribeChannel(channel: string): void
  unsubscribeChannel(channel: string): void
  unsubscribeAllChannels(): Promise<void>
  eventCallbacks: ObjectType
  eventHandler: FunctionType
}

export const CentrifugeService: CentrifugeServiceType = {
  centrifuge: null,
  events: {},
  eventCallbacks: [],

  async connect() {
    try {
      if (!CentrifugeService.centrifuge) {
        CentrifugeService.centrifuge = new Centrifuge(config.CENTRIFUGE_CONFIG.AUTH_ENDPOINT, {
          debug: true,
          // token: ApiService.getInstance().getAuthToken().replace('Bearer ', ''),
          getToken: async() => {
            const firebaseToken = await StoreRef.store.AuthStore.getFirebaseIdToken()
            return firebaseToken
          }
        })
      }
      // Trigger actual connection establishement.
      if (CentrifugeService.centrifuge.state !== CONNECTION_STATES.CONNECTED && CentrifugeService.centrifuge.state !== CONNECTION_STATES.CONNECTING) {
        await CentrifugeService.centrifuge.connect()
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`Centrifuge Connection Error: ${String(error)}`)
    }
  },

  subscribeChannel: (channel: string) => {
    const publicEventServiceMapping = StoreRef.store.AppStaticConfigStore.pubSubEventsConfig.publicEventServiceMapping || {}
    Object.keys(publicEventServiceMapping).forEach((eventName) => {
      if (publicEventServiceMapping[eventName] === 'centrifuge') {
        CentrifugeService.subscribeEvent(eventName, channel)
      }
    })
  },

  unsubscribeChannel: (channel: string) => {
    const publicEventServiceMapping = StoreRef.store.AppStaticConfigStore.pubSubEventsConfig.publicEventServiceMapping || {}
    Object.keys(publicEventServiceMapping).forEach((eventName) => {
      if (publicEventServiceMapping[eventName] === 'centrifuge') {
        CentrifugeService.unsubscribeEvent(eventName, channel)
      }
    })
  },

  eventHandler: (event: ObjectType) => {
    Logger.log(`CENTRIFUGE::eventHandler - event: ${JSON.stringify(event)}` )
    if (event?.data) {
      try {
        const { channelName, channel: eventName } = event
        const eventData = typeof event.data === 'string' ? JSON.parse(event.data) : event.data
        Logger.log(`CENTRIFUGE::eventHandler - channelName: ${channelName}, eventName: ${eventName}`)
        const _eventName = eventName.slice(0, eventName.indexOf(':'))
        CentrifugeService.eventCallbacks.forEach((callback: PubSubEventCallbackType) => callback(channelName, _eventName, eventData))
      } catch (error) {
        Logger.error(`CENTRIFUGE::eventHandler - error: ${error}`, error)
      }
    }
  },

  subscribeEvents: (callback: FunctionType) => {
    CentrifugeService.connect()
    const eventServiceMapping = StoreRef.store.AppStaticConfigStore.pubSubEventsConfig.eventServiceMapping || {}
    Object.keys(eventServiceMapping).forEach((eventName) => {
      if (eventServiceMapping[eventName] === 'centrifuge') {
        if (!CentrifugeService.eventCallbacks.find((cb: FunctionType) => cb === callback)) {
          CentrifugeService.eventCallbacks.push(callback)
        }
        CentrifugeService.subscribeEvent(eventName)
      }
    })
  },

  subscribeSecondaryEvent: async (channelName: string, callback: FunctionType) => {
    try {
      await CentrifugeService.connect()
      if (CentrifugeService.centrifuge && !CentrifugeService.centrifuge?.getSubscription(channelName)) {
        const sub = CentrifugeService.centrifuge.newSubscription(channelName)
        sub.on('publication', callback)

        sub.subscribe()
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`Centrifuge Subscribe Error: ${String(error)}`)
      Logger.log(`Centrifuge: Subscribe Error ${String(error)}`)
    }

  },

  subscribeEvent: async (eventName: string, channel = '') => {
    try {
      let channelName
      if (CENTRIFUGE_EVENT_NAMES[eventName]) {
        channelName = `${CENTRIFUGE_EVENT_NAMES[eventName] || channel}${StoreRef.store.AuthStore.userId}`
      } else if (channel) {
        channelName = `${eventName}:${channel}`
      } else {
        return
      }
      await CentrifugeService.connect()
      if (CentrifugeService.centrifuge && !CentrifugeService.centrifuge?.getSubscription(channelName)) {
        // Allocate Subscription to a channel.
        const sub = CentrifugeService.centrifuge.newSubscription(channelName)

        sub.on('publication', CentrifugeService.eventHandler)

        sub.subscribe()

        CentrifugeService.events[channelName] = sub

      }

    } catch (error) {
      ErrorHandler.addBreadcrumb(`Centrifuge Subscribe Error: ${String(error)}`)
      Logger.log(`Centrifuge: Subscribe Error ${String(error)}`)
    }
  },

  unsubscribeEvent(eventName: string, channel = '') {
    try {
      let channelName
      if (CENTRIFUGE_EVENT_NAMES[eventName]) {
        channelName = `${CENTRIFUGE_EVENT_NAMES[eventName] || channel}${StoreRef.store.AuthStore.userId}`
      } else if (channel) {
        channelName = `${eventName}:${channel}`
      } else {
        return
      }
      if (CentrifugeService.centrifuge?.getSubscription(channelName)) {
        CentrifugeService.centrifuge.removeSubscription(CentrifugeService.events[channelName])
      }

      Logger.log('CENTRIFUGE: Unsubscribed Events: ', channelName)

      delete CentrifugeService.events[channelName]

    } catch (error) {
      ErrorHandler.addBreadcrumb(`Centrifuge Unsubscribe Error: ${String(error)}`)
      Logger.log(`Centrifuge: Unsubscribe Channel Error: ${String(error)}`)
    }
  },

  unsubscribeAllEvents() {
    try {
      for (const channelName in CentrifugeService.events) {
        if (CentrifugeService.centrifuge?.getSubscription(channelName)) {
          CentrifugeService.centrifuge?.removeSubscription(CentrifugeService.events[channelName])
        }
        delete CentrifugeService.events[channelName]
      }

      Logger.log('CENTRIFUGE: Unsubscribed All Events')

    } catch (error) {
      ErrorHandler.addBreadcrumb(`Centrifuge Unsubscribe Error: ${String(error)}`)
      Logger.log(`Centrifuge: Unsubscribe Channel Error: ${String(error)}`)
    }
  },

  async disconnect() {
    try {
      if (CentrifugeService.centrifuge?.state !== CONNECTION_STATES.DISCONNECTED && CentrifugeService.centrifuge?.state !== CONNECTION_STATES.CLOSED) {
        await CentrifugeService.centrifuge?.disconnect()
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`Centrifuge Disconnect Error: ${String(error)}`)
      Logger.log(`CENTRIFUGE: Disconnection Error: ${String(error)}`)
    }
  },

  // subscribeChannel: (eventName: string, callback: FunctionType) => void
  // unsubscribeChannel: (eventName: string) => void

  sendEvent(eventName: string, payload: any) {
    try {
      const channelName = `${CENTRIFUGE_EVENT_NAMES[eventName]}${StoreRef.store.AuthStore.userId}`
      CentrifugeService.centrifuge?.publish(channelName, payload)
      Logger.log(`CENTRIFUGE::sendEvent - channelName: ${channelName}, event: ${eventName}, payload: ${payload}`)
    } catch (error) {
      Logger.error(`CENTRIFUGE::sendEvent - error: ${error}, event: ${eventName} payload: ${payload}`, error)
    }
  },

  unsubscribeAllChannels: async () => {
    await CentrifugeService.unsubscribeAllEvents()
    // await CentrifugeService.disconnect()
    // CentrifugeService.centrifuge = null
  }

}
