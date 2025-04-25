import { Pusher, PusherAuthorizerResult, PusherEvent } from '@pusher/pusher-websocket-react-native'
import { config } from '@config'
import { EVENT_SERVICES, ErrorHandler, Logger } from '@services'
import { Device } from '@utils'
import { getDecodedToken } from '../../services/firebase-oauth/react-hooks/firebase-config'
import { StoreRef } from '@models'

const CONNECTION_STATES = {
  CONNECTED: 'CONNECTED',
  CONNECTING: 'CONNECTING',
  RECONNECTING: 'RECONNECTING'
}

export enum PUSHER_PREFIX {
  CHANNEL_PREFIX = 'private-',
  CLIENT_EVENT_PREFIX = 'client-'
}

const PUSHER = Pusher.getInstance()
const eventCallbacks: PubSubEventCallbackType[] = []
const sendEventsQueue: { eventName: string; payload: object }[] = []

export const PusherService = {
  pusher: PUSHER,
  eventCallbacks,
  sendEventsQueue,
  getChannel: PUSHER.getChannel,
  subscribeChannelPromise: null,
  subscribeChannelPromiseResolved: false,

  connect: async (): Promise<void> => {
    try {
      if (![CONNECTION_STATES.CONNECTED, CONNECTION_STATES.CONNECTING, CONNECTION_STATES.RECONNECTING].includes(PUSHER.connectionState)) {
        await PUSHER.init({
          apiKey: Device.pusherAppKey,
          cluster: config.PUSHER_CONFIG.CLUSTER,
          onAuthorizer: PusherService.onAuthorizer,
          onConnectionStateChange: PusherService.onPusherConnectionStateChange
        })
        await PUSHER.connect()
      } else {
        ErrorHandler.addBreadcrumb('PUSHER::connect - Already Connected')
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`PUSHER::connect - error: ${String(error)}`)
    }
  },

  // Authorize Pusher Channel
  onAuthorizer: async (channelName: string, socketId: string): Promise<object> => {
    ErrorHandler.addBreadcrumb(`PUSHER::onAuthorizer - channelName: ${channelName}, socketId: ${socketId}`)
    try {
      const authData = await getDecodedToken()
      const { token = '' } = authData
      const response = await fetch(config.PUSHER_CONFIG.AUTH_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'authorization': `Bearer ${token}` },
        body: JSON.stringify({ socket_id: socketId, channel_name: channelName })
      })
      const apiResponse = await response.json()
      const body = apiResponse?.response?.data as PusherAuthorizerResult
      ErrorHandler.addBreadcrumb(`PUSHER::onAuthorizer - response: ${JSON.stringify(body)}`)
      return body
    } catch (error) {
      Logger.error(`PUSHER::onAuthorizer - error: ${error}`, error)
      return {}
    }
  },

  // Check Connection Current State
  onPusherConnectionStateChange: (current: string, old: string): void => {
    Logger.log(`PUSHER::onPusherConnectionStateChange - old: ${old}, current: ${current}`)
  },

  eventHandler: (event: PusherEvent): void => {
    Logger.log(`PUSHER::eventHandler - event: ${JSON.stringify(event)}` )
    if (event?.data) {
      try {
        const { channelName, eventName } = event
        const eventServiceMapping = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.eventServiceMapping || {}
        const publicEventServiceMapping = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.publicEventServiceMapping || {}
        if (eventServiceMapping[eventName] === EVENT_SERVICES.centrifuge || publicEventServiceMapping[eventName] === EVENT_SERVICES.centrifuge) {
          return
        }
        const eventData = typeof event.data === 'string' ? JSON.parse(event.data) : event.data
        Logger.log(`PUSHER::eventHandler - channelName: ${channelName}, eventName: ${eventName}`)
        eventCallbacks.forEach((callback: PubSubEventCallbackType) => callback(channelName, eventName, eventData))
      } catch (error) {
        Logger.error(`PUSHER::eventHandler - error: ${error}`, error)
      }
    }
  },

  subscribeEvents: (callback: FunctionType): void => {
    PusherService.subscribeChannel(`${PUSHER_PREFIX.CHANNEL_PREFIX}${StoreRef.store?.AuthStore.userId}`)
    if (eventCallbacks.find((cb: FunctionType) => cb === callback)) {
      Logger.log(`PUSHER::subscribeEvent - Event already exists, eventCallbacks: ${eventCallbacks.length}`)
    } else {
      eventCallbacks.push(callback)
    }
    Logger.log(`PUSHER::subscribeEvent - eventCallbacks: ${eventCallbacks.length}`)
  },

  unsubscribeEvents: (callback: FunctionType): void => {
    const index = eventCallbacks.indexOf(callback)
    if (index > -1) {
      eventCallbacks.splice(index, 1)
    }
    Logger.log(`PUSHER::unsubscribeEvent - eventCallbacks: ${eventCallbacks.length}`)
  },

  subscribeChannel: async (channelName: string): Promise<boolean> => {
    await PusherService.connect()
    return new Promise((resolve) => {
      try {
        Logger.log(`PUSHER::subscribeChannel - channelName: ${channelName}`)
        if (!PUSHER.getChannel(channelName)) {
          PUSHER.subscribe({
            channelName,
            onSubscriptionError: (channel: string, message: string, error: string) => {
              Logger.log(`PUSHER::onSubscriptionError - message: ${message}, channel: ${channel}, error: ${error}`)
              resolve(false)
            },
            onSubscriptionSucceeded: () => {
              Logger.log(`PUSHER::onSubscriptionSucceeded - channelName: ${channelName}`)
              PusherService.sendEventsQueue.forEach(({ eventName, payload }) => {
                PusherService.sendEvent(eventName, payload)
              })
              resolve(true)
            },
            onEvent: PusherService.eventHandler
          })
        } else {
          Logger.log(`PUSHER::subscribeChannel - Already Subscribed, channelName: ${channelName}`)
          resolve(true)
        }
      } catch (error) {
        Logger.error(`PUSHER::subscribeChannel - channelName: ${channelName}, error: ${error}`, error)
      }
    })
  },

  unsubscribeChannel: async (channelName: string): Promise<void> => {
    try {
      Logger.log(`PUSHER::unsubscribeChannel - channelName: ${channelName}`)
      if (PUSHER.getChannel(channelName)) {
        await PUSHER.unsubscribe({ channelName })
        Logger.log(`PUSHER::unsubscribeChannel - Unsubscribing, channelName: ${channelName}`)
      } else {
        Logger.log(`PUSHER::unsubscribeChannel - No active channels, channelName: ${channelName}`)
      }
    } catch (error) {
      Logger.error(`PUSHER::unsubscribeChannel - channelName: ${channelName}, error: ${error}`, error)
    }
  },

  sendEvent: async (eventName: string, payload: object = {}): Promise<void> => {
    const channelName = `${PUSHER_PREFIX.CHANNEL_PREFIX}${StoreRef.store?.AuthStore.userId}`
    const event = `${PUSHER_PREFIX.CLIENT_EVENT_PREFIX}${eventName}`
    try {
      if (PUSHER.channels?.get(channelName)) {
        Logger.log(`PUSHER::sendEvent - channelName: ${channelName}, event: ${event}, payload: ${JSON.stringify(payload)}`)
        await PUSHER.getChannel(channelName)?.trigger(new PusherEvent({ channelName, eventName: event, data: JSON.stringify(payload) }))
      } else {
        Logger.log(`PUSHER::sendEvent - Channel not active, channelName: ${channelName}`)
        if (PusherService.sendEventsQueue.findIndex(item => item.eventName === eventName) === -1) {
          PusherService.sendEventsQueue.push({ eventName, payload })
        }
      }
    } catch (error) {
      Logger.error(`PUSHER::sendEvent - error: ${error}, channelName: ${channelName}, event: ${event} payload: ${JSON.stringify(payload)}`, error)
    }
  },

  unsubscribeAllChannels: (): void => {
    new Map(PUSHER.channels).forEach((channel) => PUSHER.unsubscribe({ channelName: channel.channelName }))
    PusherService.sendEventsQueue = []
  },

  disconnect: async (): Promise<void> => {
    Logger.log('PUSHER::disconnect')
    try {
      if (PUSHER.connectionState === CONNECTION_STATES.CONNECTED) {
        eventCallbacks.length = 0
        await PUSHER.disconnect()
      }
    } catch (error) {
      Logger.log(`PUSHER::disconnect - error: ${error}`)
    }
  }
}
