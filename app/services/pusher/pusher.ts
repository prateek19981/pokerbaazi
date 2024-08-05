import { Pusher, PusherAuthorizerResult, PusherEvent } from '@pusher/pusher-websocket-react-native'
import { config } from '@config'
import { ErrorHandler, Logger } from '@services'
import { Device } from '@utils'
import { getDecodedToken } from '../../services/firebase-oauth/react-hooks/firebase-config'

export const CONNECTION_STATES = {
  CONNECTED: 'CONNECTED',
  CONNECTING: 'CONNECTING',
  RECONNECTING: 'RECONNECTING'
}

const PUSHER = Pusher.getInstance()
const eventCallbacks: PubSubEventCallbackType[] = []

export const PusherService = {
  pusher: PUSHER,
  eventCallbacks,
  getChannel: PUSHER.getChannel,

  connect: async () => {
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
        ErrorHandler.addBreadcrumb(`PUSHER::connect - Already Connected`)
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`PUSHER::connect - error: ${String(error)}`)
    }
  },

  // Authorize Pusher Channel
  onAuthorizer: async (channelName: string, socketId: string) => {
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
      ErrorHandler.log(`PUSHER::onAuthorizer - error: ${error}`)
      return {}
    }
  },

  // Check Connection Current State
  onPusherConnectionStateChange: (current: string, old: string) => {
    Logger.log(`PUSHER::onPusherConnectionStateChange - old: ${old}, current: ${current}`)
  },

  eventHandler: (event: ObjectType) => {
    Logger.log(`PUSHER::eventHandler - event: ${JSON.stringify(event)}`, )
    if(event?.data) {
      try {
        const { channelName, eventName } = event
        const eventData = typeof event.data === 'string' ? JSON.parse(event.data) : event.data
        Logger.log(`PUSHER::eventHandler - channelName: ${channelName}, eventName: ${eventName}`)
        eventCallbacks.forEach((callback: PubSubEventCallbackType) => callback(channelName, eventName, eventData))
      } catch (error) {
        ErrorHandler.log(`PUSHER::eventHandler - error: ${error}`)
      }
    }
  },

  subscribeEvents: (callback: FunctionType) => {
    if (eventCallbacks.find((cb: FunctionType) => cb === callback)) {
      Logger.log(`PUSHER::subscribeEvent - Event already exists, eventCallbacks: ${eventCallbacks.length}`)
    } else {
      eventCallbacks.push(callback)
    }
    Logger.log(`PUSHER::subscribeEvent - eventCallbacks: ${eventCallbacks.length}`)
  },

  unsubscribeEvents: (callback: FunctionType) => {
    const index = eventCallbacks.indexOf(callback)
    if(index > -1) {
      eventCallbacks.splice(index, 1)
    }
    Logger.log(`PUSHER::unsubscribeEvent - eventCallbacks: ${eventCallbacks.length}`)
  },

  subscribeChannel: async (channelName: string) : Promise<boolean> => {
    await PusherService.connect()
    return new Promise((resolve) => {
      try {
        Logger.log(`PUSHER::subscribeChannel - channelName: ${channelName}`)
        if (!PUSHER.getChannel(channelName)) {
          PUSHER.subscribe({
            channelName,
            onSubscriptionError: (channel: string, message: string, error: any) => {
              Logger.log(`PUSHER::onSubscriptionError - message: ${message}, channel: ${channel}, error: ${error}`)
              resolve(false)
            },
            onSubscriptionSucceeded: () => {
              Logger.log(`PUSHER::onSubscriptionSucceeded - channelName: ${channelName}`)
              resolve(true)
            },
            onEvent: PusherService.eventHandler
          })
        } else {
          Logger.log(`PUSHER::subscribeChannel - Already Subscribed, channelName: ${channelName}`)
          resolve(true)
        }
      } catch (error) {
        ErrorHandler.log(`PUSHER::subscribeChannel - channelName: ${channelName}, error: ${error}`)
      }
    })
  },

  unsubscribeChannel: async (channelName: string) => {
    try {
      Logger.log(`PUSHER::unsubscribeChannel - channelName: ${channelName}`)
      if (PUSHER.getChannel(channelName)) {
        await PUSHER.unsubscribe({ channelName })
        Logger.log(`PUSHER::unsubscribeChannel - Unsubscribing, channelName: ${channelName}`)
      } else {
        Logger.log(`PUSHER::unsubscribeChannel - No active channels, channelName: ${channelName}`)
      }
    } catch (error) {
      ErrorHandler.log(`PUSHER::unsubscribeChannel - channelName: ${channelName}, error: ${error}`)
    }
  },

  sendEvent: async (channelName: string, event: string, payload: any = {}) => {
    try {
      if (PUSHER.channels?.get(channelName)) {
        Logger.log(`PUSHER::sendEvent - channelName: ${channelName}, event: ${event}, payload: ${JSON.stringify(payload)}`)
        await PUSHER.getChannel(channelName)?.trigger(new PusherEvent({ channelName, eventName: event, data: JSON.stringify(payload) }))
      } else {
        Logger.log(`PUSHER::sendEvent - Channel not active, channelName: ${channelName}`)
      }
    } catch (error) {
      ErrorHandler.log(`PUSHER::sendEvent - error: ${error}, channelName: ${channelName}, event: ${event} payload: ${JSON.stringify(payload)}`)
    }
  },

  unsubscribeAllChannels : () => {
    new Map(PUSHER.channels).forEach((channel) => PUSHER.unsubscribe({ channelName: channel.channelName }));
  },

  disconnect: async () => {
    Logger.log(`PUSHER::disconnect`)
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
