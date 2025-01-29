import { Device } from '@baazi-games/rn-utils-device'
import { config } from '@config'
import { StoreRef } from '@models'
import { Logger } from '@baazi-games/rn-services-logger'
import { EVENT_CONSTANTS } from '../pubsub-service'
import { Centrifuge, Subscription } from 'centrifuge'

// SERVICE CONSTANTS
export const CENTRIFUGE_EVENT_NAMES = {
  [EVENT_CONSTANTS.CURRENT_LEADERBOARD_RANK]: 'current_leaderboard_rank_v2:LB#',
  [EVENT_CONSTANTS.JOIN_TABLE]: 'client-join_table:LB#',
  [EVENT_CONSTANTS.ALL_ACTIVE_LB_DATA]: 'client-all_active_lb_data:LB#',
  [EVENT_CONSTANTS.CURRENT_LEADERBOARD_STATS]: 'current_leaderboard_stats_v2:LB#',
  [EVENT_CONSTANTS.JOIN_TABLE_OFC]: 'client-join_table_ofc:OFC#',
  [EVENT_CONSTANTS.CURRENT_OFC_STATS]: 'current_ofc_stats:OFC#',
  [EVENT_CONSTANTS.MY_MISSION_EARNED_COINS]: 'my_mission_earned_coins:PT#',
  [EVENT_CONSTANTS.JOIN_TABLE_MISSION]: 'client-join_table_missions:UM#',
  [EVENT_CONSTANTS.USER_MISSION_PROGRESS]: 'user_mission_progress:UM#',
  [EVENT_CONSTANTS.ALL_USER_MISSION_INFO]: 'all-user-mission-info:UM#',
  [EVENT_CONSTANTS.USER_MISSION_ASSIGNED_TASK]: 'user-mission-assigned-task:UM#'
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

  connect(): Promise<void> | void
  subscribeEvents(callback: FunctionType): void
  subscribeSecondaryEvent: (channel: string, callback: FunctionType) => void
  subscribeEvent(eventName: string, channel?: string): Promise<void>
  unsubscribeEvent(eventName: string, channel?: string): Promise<void> | void
  unsubscribeAllEvents(): Promise<void> | void
  disconnect(): Promise<void> | void
  sendEvent(eventName: string, payload: object): Promise<void> | void
  subscribeChannel(channel: string): void
  unsubscribeChannel(channel: string): void
  unsubscribeAllChannels(): Promise<void>
  eventCallbacks: PubSubEventCallbackType[]
  eventHandler: FunctionType
}

export const CentrifugeService: CentrifugeServiceType = {
  centrifuge: null,
  events: {},
  eventCallbacks: [],

  connect(): void {
    Logger.log(`CentrifugeService::connect - state: ${CentrifugeService.centrifuge?.state}`)
    try {
      if (!CentrifugeService.centrifuge) {
        CentrifugeService.centrifuge = new Centrifuge(config.CENTRIFUGE_CONFIG.AUTH_ENDPOINT, {
          debug: Device.isDebug,
          // token: ApiService.getInstance().getAuthToken().replace('Bearer ', ''),
          getToken: async (): Promise<string> => await StoreRef.store?.AuthStore.getFirebaseIdToken()
        })

        // Trigger actual connection establishment.
        CentrifugeService.centrifuge.on('connected', (data) => Logger.log(`CentrifugeService::connected - data: ${JSON.stringify(data)}`))
        CentrifugeService.centrifuge.on('connecting', (data) => Logger.log(`CentrifugeService::connecting - data: ${JSON.stringify(data)}`))
        CentrifugeService.centrifuge.on('disconnected', (data) => Logger.log(`CentrifugeService::disconnected - data: ${JSON.stringify(data)}`))
        CentrifugeService.centrifuge.on('error', (data) => Logger.error('CentrifugeService::error - ', `data: ${JSON.stringify(data)}`))
      }

      if (
        CentrifugeService.centrifuge.state !== CONNECTION_STATES.CONNECTED &&
        CentrifugeService.centrifuge.state !== CONNECTION_STATES.CONNECTING
      ) {
        CentrifugeService.centrifuge.connect()
      }
    } catch (error) {
      Logger.error(`CentrifugeService::connect - failed, error: ${String(error)}`, error)
    }
  },

  subscribeChannel: (channel: string) => {
    Logger.log(`CentrifugeService::subscribeChannel - channel: ${channel}`)
    try {
      const publicEventServiceMapping = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.publicEventServiceMapping || {}
      Object.keys(publicEventServiceMapping).forEach((eventName) => {
        if (publicEventServiceMapping[eventName] === 'centrifuge') {
          CentrifugeService.subscribeEvent(eventName, channel)
        }
      })
      Logger.log(`CentrifugeService::subscribeChannel - success, channel: ${channel}`)
    } catch (error) {
      Logger.error(`CentrifugeService::subscribeChannel - failed, channel: ${channel}, error: ${String(error)}`, error)
    }
  },

  unsubscribeChannel: (channel: string) => {
    Logger.log(`CentrifugeService::unsubscribeChannel - channel: ${channel}`)
    try {
      const publicEventServiceMapping = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.publicEventServiceMapping || {}
      Object.keys(publicEventServiceMapping).forEach((eventName) => {
        if (publicEventServiceMapping[eventName] === 'centrifuge') {
          CentrifugeService.unsubscribeEvent(eventName, channel)
        }
      })
      Logger.log(`CentrifugeService::unsubscribeChannel - success, channel: ${JSON.stringify(channel)}`)
    } catch (error) {
      Logger.error(`CentrifugeService::unsubscribeChannel - failed, channel: ${channel}, error: ${String(error)}`, error)
    }
  },

  eventHandler: (event: PubSubEventType) => {
    Logger.log(`CentrifugeService::eventHandler - event: ${JSON.stringify(event)}`)
    try {
      if (event?.data) {
        const { channelName, channel: eventName } = event
        const eventData = typeof event.data === 'string' ? JSON.parse(event.data) : event.data
        const _eventName = eventName.slice(0, eventName.indexOf(':'))
        CentrifugeService.eventCallbacks.forEach((callback: PubSubEventCallbackType) => callback(channelName, _eventName, eventData))
        Logger.log(`CentrifugeService::eventHandler - success, event: ${JSON.stringify(event)}`)
      }
    } catch (error) {
      Logger.error(`CentrifugeService::eventHandler - failed, event: ${JSON.stringify(event)}, error: ${String(error)}`, error)
    }
  },

  subscribeEvents: (callback: FunctionType) => {
    Logger.log('CentrifugeService::subscribeEvents')
    try {
      CentrifugeService.connect()
      const eventServiceMapping = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.eventServiceMapping || {}
      Logger.log(`CentrifugeService::subscribeEvents - eventServiceMapping: ${JSON.stringify(eventServiceMapping)}`)
      Object.keys(eventServiceMapping).forEach((eventName) => {
        if (eventServiceMapping[eventName] === 'centrifuge') {
          if (!CentrifugeService.eventCallbacks.find((cb: FunctionType) => cb === callback)) {
            CentrifugeService.eventCallbacks.push(callback)
          }
          CentrifugeService.subscribeEvent(eventName)
        }
      })
      Logger.log('CentrifugeService::subscribeEvents - success')
    } catch (error) {
      Logger.error(`CentrifugeService::subscribeEvents - failed, error: ${String(error)}`, error)
    }
  },

  subscribeSecondaryEvent: async (channel: string, callback: FunctionType) => {
    Logger.log(`CentrifugeService::subscribeSecondaryEvent - channel: ${channel}`)
    try {
      await CentrifugeService.connect()
      if (CentrifugeService.centrifuge && !CentrifugeService.centrifuge?.getSubscription(channel)) {
        const sub = CentrifugeService.centrifuge.newSubscription(channel)
        sub.on('publication', callback)

        sub.subscribe()
      }
      Logger.log(`CentrifugeService::subscribeSecondaryEvent - success, channel: ${channel}`)
    } catch (error) {
      Logger.error(`CentrifugeService::subscribeSecondaryEvent - failed, channel: ${channel}, error: ${String(error)}`, error)
    }
  },

  subscribeEvent: async (eventName: string, channel = '') => {
    Logger.log(`CentrifugeService::subscribeEvent - eventName: ${eventName}, channel: ${channel}`)
    try {
      let channelName: string
      if (CENTRIFUGE_EVENT_NAMES[eventName]) {
        channelName = `${CENTRIFUGE_EVENT_NAMES[eventName] || channel}${StoreRef.store?.AuthStore.userId}`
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
      Logger.log(`CentrifugeService::subscribeEvent - success,  eventName: ${eventName}, channelName: ${channelName}`)
    } catch (error) {
      Logger.error(`CentrifugeService::subscribeEvent - failed, eventName: ${eventName}, channel: ${channel}, error: ${String(error)}`, error)
    }
  },

  unsubscribeEvent(eventName: string, channel = '') {
    Logger.log(`CentrifugeService::unsubscribeEvent - eventName: ${eventName}, channel: ${channel}`)
    try {
      let channelName: string
      if (CENTRIFUGE_EVENT_NAMES[eventName]) {
        channelName = `${CENTRIFUGE_EVENT_NAMES[eventName] || channel}${StoreRef.store?.AuthStore.userId}`
      } else if (channel) {
        channelName = `${eventName}:${channel}`
      } else {
        return
      }
      if (CentrifugeService.centrifuge?.getSubscription(channelName)) {
        CentrifugeService.centrifuge.removeSubscription(CentrifugeService.events[channelName])
      }

      delete CentrifugeService.events[channelName]
      Logger.log(`CentrifugeService::unsubscribeEvent - success,  eventName: ${eventName}, channelName: ${channelName}`)
    } catch (error) {
      Logger.error(`CentrifugeService::unsubscribeEvent - failed, error: ${String(error)}`, error)
    }
  },

  unsubscribeAllEvents() {
    Logger.log(`CentrifugeService::unsubscribeAllEvents - events: ${JSON.stringify(Object.keys(CentrifugeService.events))}`)
    try {
      for (const channel in CentrifugeService.events) {
        if (CentrifugeService.centrifuge?.getSubscription(channel)) {
          CentrifugeService.centrifuge?.removeSubscription(CentrifugeService.events[channel])
        }
        delete CentrifugeService.events[channel]
      }

      Logger.log('CentrifugeService::unsubscribeAllEvents - success')
    } catch (error) {
      Logger.error(`CentrifugeService::unsubscribeAllEvents - failed, error: ${String(error)}`, error)
    }
  },

  disconnect() {
    Logger.log('CentrifugeService::disconnect')
    try {
      if (
        CentrifugeService.centrifuge?.state !== CONNECTION_STATES.DISCONNECTED &&
        CentrifugeService.centrifuge?.state !== CONNECTION_STATES.CLOSED
      ) {
        CentrifugeService.centrifuge?.disconnect()
      }
      CentrifugeService.centrifuge = null
      Logger.log('CentrifugeService::disconnect - success')
    } catch (error) {
      Logger.error(`CentrifugeService::disconnect - failed, error: ${String(error)}`, error)
    }
  },

  sendEvent(eventName: string, payload: object) {
    Logger.log(`CentrifugeService::sendEvent - eventName: ${JSON.stringify(eventName)}, payload: ${JSON.stringify(payload)}`)
    try {
      const channel = `${CENTRIFUGE_EVENT_NAMES[eventName]}${StoreRef.store?.AuthStore.userId}`
      CentrifugeService.centrifuge?.publish(channel, payload)
      Logger.log(`CentrifugeService::sendEvent - success, eventName: ${eventName}, payload: ${payload}`)
    } catch (error) {
      Logger.error(`CentrifugeService::sendEvent - failed, eventName: ${eventName}, payload: ${payload}, error: ${String(error)}`, error)
    }
  },

  unsubscribeAllChannels: async () => {
    Logger.log('CentrifugeService::unsubscribeAllChannels')
    try {
      await CentrifugeService.unsubscribeAllEvents()
      Logger.log('CentrifugeService::unsubscribeAllChannels - success')
    } catch (error) {
      Logger.error(`CentrifugeService::unsubscribeAllChannels - failed, error: ${String(error)}`, error)
    }
  }
}
