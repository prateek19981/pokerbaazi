import { Pusher, PusherAuthorizerResult, PusherEvent } from '@pusher/pusher-websocket-react-native'
import { config } from '@config'
import { ErrorHandler, Logger, IPubSubService } from '@services'
import { Device } from '@utils'
import { getDecodedToken } from '../../services/firebase-oauth/react-hooks/firebase-config'

export const CONNECTION_STATES = {
  CONNECTED: 'CONNECTED',
  CONNECTING: 'CONNECTING',
  RECONNECTING: 'RECONNECTING',
}

export class PusherService implements IPubSubService {
  pusher: Pusher
  static events: object
  constructor() {
    this.pusher = Pusher.getInstance()
    PusherService.events = {}
  }

  async connect() {
    try {
      if (!([CONNECTION_STATES.CONNECTED, CONNECTION_STATES.CONNECTING, CONNECTION_STATES.RECONNECTING].includes(this.pusher?.connectionState))) {
        await this.pusher.init({
          apiKey: Device.pusherAppKey,
          cluster: config.PUSHER_CONFIG.CLUSTER,
          onAuthorizer: this.onAuthorizer,
          onConnectionStateChange: this.onPusherConnectionStateChange
        })
        await this.pusher.connect()
      } else {
        Logger.log('PUSHER: Already Connected.')
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`Pusher Connection Error: ${String(error)}`)
    }
  }

  eventHandler(event: ObjectType) {
    event = JSON.parse(JSON.stringify(event))
    Logger.log('PUSHER: Event - ', event)
    try {
      if (event.eventName in PusherService.events) {
        const callbacks = PusherService.events[event.eventName]
        if (callbacks) {
          callbacks.forEach((callback: (data: ObjectType) => void) => callback(event))
        }
      }
    } catch (error) {
      Logger.log(error)
    }
  }

  subscribeEvent(eventName: string, callback: FunctionType) {
    if (eventName in PusherService.events && PusherService.events[eventName].find((cb: FunctionType) => cb === callback)) {
      Logger.log('PUSHER: Event already exists')
    } else if (eventName in PusherService.events) {
      PusherService.events[eventName].push(callback)
    } else {
      PusherService.events[eventName] = [callback]
    }
    Logger.log('PUSHER: Subscribed Events: ', PusherService.events)
  }

  async unsubscribeEvent(eventName: string, callback: FunctionType) {
    PusherService.events[eventName] = PusherService.events[eventName].filter((func: FunctionType) => func !== callback)
    if (PusherService.events[eventName].length === 0)
      delete PusherService.events[eventName]
    Logger.log('PUSHER: Unsubscribed Events: ', PusherService.events)
  }

  async subscribeChannel(channelName: string, onSuccess: () => void, onError: () => void) {
    try {
      await this.connect()
      if (!(this.pusher?.getChannel(channelName))) {
        await this.pusher.subscribe({
          channelName,
          onSubscriptionError: (channelName: string, message: string, e: any) => {
            Logger.log('PUSHER: Channel Subscription Failed: ', message, channelName, e)
            onError()
          },
          onSubscriptionSucceeded: () => {
            Logger.log('PUSHER: Channel Subscription Succeeded.')
            onSuccess()
          },
          onEvent: this.eventHandler
        })
      } else {
        Logger.log('PUSHER: Already subscribed.')
        onSuccess()
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`Pusher Subscribe Error: ${String(error)}`)
      Logger.log(`PUSHER: Subscribe Error ${String(error)}`)
    }
  }

  async sendEvent(channelName: string, event: string, payload: any = {}) {
    try {
      if (this.pusher?.channels?.get(channelName)) {
        Logger.log(`PUSHER: Triggered event ${event} for channel: ${this.pusher.getChannel(channelName)}`)
        await this.pusher.getChannel(channelName)?.trigger(new PusherEvent({
          channelName,
          eventName: event,
          data: JSON.stringify(payload)
        }))
      } else {
        Logger.log('No active channels to trigger events')
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`Pusher Trigger Event Error: ${String(error)}`)
      Logger.log(`PUSHER: Send Event Error: ${String(error)}`)
    }
  }

  async disconnect() {
    try {
      if (this.pusher.connectionState === 'CONNECTED')
        await this.pusher?.disconnect()
    } catch (error) {
      ErrorHandler.addBreadcrumb(`Pusher Disconnect Error: ${String(error)}`)
      Logger.log(`PUSHER: Disconnection Error: ${String(error)}`)
    }
  }

  async unsubscribeChannel(channelName: string) {
    try {
      if (this.pusher?.getChannel(channelName)) {
        PusherService.events = {}
        await this.pusher?.unsubscribe({ channelName })
        Logger.log(`PUSHER: Unsubscribed Channel: ${channelName}`)
      } else {
        Logger.log('PUSHER: No active channels.')
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`Pusher Unsubscribe Error: ${String(error)}`)
      Logger.log(`PUSHER: Unsubscribe Channel Error: ${String(error)}`)
    }
  }

  // Authorize Pusher Channel
  async onAuthorizer (channelName: string, socketId: string) {
    Logger.log(`PUSHER: calling onAuthorizer. channelName=${channelName}, socketId=${socketId}`)
    try {
      const authData = await getDecodedToken()
      const { token = '' } = authData
      const response = await fetch(config.PUSHER_CONFIG.AUTH_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          socket_id: socketId,
          channel_name: channelName,
        }),
      })
      const apiResponse = await response.json()
      const body = apiResponse?.response?.data as PusherAuthorizerResult
      Logger.log(`PUSHER: Authorizer Response ${JSON.stringify(body)}`)
      return body
    } catch (error) {
      Logger.log('PUSHER: Authorizer Failed. ', error)
      ErrorHandler.addBreadcrumb(`Pusher Authorizer Error: ${String(error)}`)
      return null
    }
  }

  // Check Connection Current State
  onPusherConnectionStateChange (current: string, old: string) {
    Logger.log(`PUSHER: Connection state - ${old} ${current}`)
  }
}
