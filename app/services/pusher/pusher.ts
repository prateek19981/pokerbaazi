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
const eventMap = {}

export const PusherService = {
  pusher: PUSHER,
  eventMap,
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
    Logger.log(`PUSHER::eventHandler - event: ${JSON.stringify(event)}`)
    event = JSON.parse(JSON.stringify(event))
    try {
      if (event.eventName in eventMap) {
        const callbacks = eventMap[event.eventName]
        if (callbacks) {
          callbacks.forEach((callback: (data: ObjectType) => void) => callback(event))
        }
      }
    } catch (error) {
      ErrorHandler.log(`PUSHER::eventHandler - error: ${error}`)
    }
  },

  subscribeEvent: (eventName: string, callback: FunctionType) => {
    if (eventName in eventMap && eventMap[eventName].find((cb: FunctionType) => cb === callback)) {
      Logger.log(`PUSHER::subscribeEvent - Event already exists, eventName: ${eventName}`)
    } else if (eventName in eventMap) {
      eventMap[eventName].push(callback)
    } else {
      eventMap[eventName] = [callback]
    }
    Logger.log(`PUSHER::subscribeEvent - eventMap: ${JSON.stringify(Object.keys(eventMap))}`)
  },

  unsubscribeEvent: (eventName: string, callback: FunctionType) => {
    eventMap[eventName] = eventMap[eventName].filter((func: FunctionType) => func !== callback)
    if (eventMap[eventName].length === 0) delete eventMap[eventName]
    Logger.log(`PUSHER::unsubscribeEvent - eventMap: ${JSON.stringify(Object.keys(eventMap))}`)
  },

  subscribeChannel: async (channelName: string, onSuccess: () => void, onError: () => void) => {
    try {
      Logger.log(`PUSHER::subscribeChannel - channelName: ${channelName}`)
      await PusherService.connect()
      if (!PUSHER.getChannel(channelName)) {
        await PUSHER.subscribe({
          channelName,
          onSubscriptionError: (channel: string, message: string, error: any) => {
            Logger.log(`PUSHER::onSubscriptionError - message: ${message}, channel: ${channel}, error: ${error}`)
            onError()
          },
          onSubscriptionSucceeded: () => {
            Logger.log(`PUSHER::onSubscriptionSucceeded - channelName: ${channelName}`)
            onSuccess()
          },
          onEvent: PusherService.eventHandler
        })
      } else {
        Logger.log(`PUSHER::subscribeChannel - Already Subscribed, channelName: ${channelName}`)
        onSuccess()
      }
    } catch (error) {
      ErrorHandler.log(`PUSHER::subscribeChannel - channelName: ${channelName}, error: ${error}`)
    }
  },

  unsubscribeChannel: async (channelName: string) => {
    try {
      Logger.log(`PUSHER::unsubscribeChannel - channelName: ${channelName}`)
      if (PUSHER.getChannel(channelName)) {
        for (let event in eventMap) {
          Logger.log(`PUSHER::unsubscribeChannel - event: ${event}`)
          delete eventMap[event]
        }
        await PUSHER.unsubscribe({ channelName })
        Logger.log(`PUSHER::unsubscribeChannel - ${channelName}`)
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
        Logger.log(`PUSHER::sendEvent - channelName: ${channelName}, event: ${event}, payload: ${payload}`)
        await PUSHER.getChannel(channelName)?.trigger(new PusherEvent({ channelName, eventName: event, data: JSON.stringify(payload) }))
      } else {
        Logger.log(`PUSHER::sendEvent - Channel not active, channelName: ${channelName}`)
      }
    } catch (error) {
      ErrorHandler.log(`PUSHER::sendEvent - error: ${error}, channelName: ${channelName}, event: ${event} payload: ${payload}`)
    }
  },

  disconnect: async () => {
    Logger.log(`PUSHER::disconnect`)
    try {
      if (PUSHER.connectionState === CONNECTION_STATES.CONNECTED) {
        await PUSHER.disconnect()
      }
    } catch (error) {
      Logger.log(`PUSHER::disconnect - error: ${error}`)
    }
  }
}
