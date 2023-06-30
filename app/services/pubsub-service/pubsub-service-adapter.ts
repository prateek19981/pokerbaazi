import { PusherService } from "@services"
export interface IPubSubService {
  connect: () => void
  disconnect: () => void
  subscribeChannel: (channelName: string, onSuccess: () => void, onError: () => void) => void
  unsubscribeChannel: (channelName: string) => void
  subscribeEvent: (eventName: string, callback: FunctionType) => void
  unsubscribeEvent: (eventName: string, callback: FunctionType) => void
  sendEvent: (channelName: string, eventName: string, payload: any) => void
}

// SERVICE CONSTANTS
export enum PUSHER_EVENT_CONSTANTS {
  PUSHER_LB_RANK_EVENT = 'current_leaderboard_rank',
  PUSHER_LB_GET_RANK_EVENT = 'join_table',
  PUSHER_LB_GET_ALL_ACTIVE_LB = 'all_active_lb_data',
  PUSHER_LB_STATS = 'current_leaderboard_stats',
  PUSHER_MY_MISSION_EARNED_COINS = 'my_mission_earned_coins',
  PUSHER_MISSIONS_PROGRESS = 'user_mission_progress',
  PUSHER_NEW_MISSION_ASSIGNED = 'user-mission-assigned-task',
  PUSHER_GET_MISSION_INFO='all-user-mission-info'
}
export enum PUSHER_PREFIX {
  CHANNEL_PREFIX = 'private-',
  CLIENT_EVENT_PREFIX = 'client-'
}
export const ACTIVE_SERVICE = 'PUSHER'

// Service Implementation
export class PubSubServiceAdapter implements IPubSubService {
  private static service: any
  private static instance: PubSubServiceAdapter
  // Singleton Implementation for PubSubServiceAdapter class
  static getInstance(service:string) {
    if (!this.instance) {
      console.log('Creating New Instance of the service...')
      switch (service) {
        case ACTIVE_SERVICE:
          this.service = new PusherService()
          this.instance = new PubSubServiceAdapter()
          break
        default:
          this.service = null
          this.instance = null
          console.log('No services found')
          break
      }
    }
    return this.instance
  }

  public async disconnect() {
    await PubSubServiceAdapter.service.disconnect()
  }

  public async connect() {
    await PubSubServiceAdapter.service.connect()
  }

  public async unsubscribeChannel(userId: string) {
    await PubSubServiceAdapter.service.unsubscribeChannel(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`)
  }

  public async subscribeChannel(userId: string) {
    return new Promise ((resolve, reject) => {
      PubSubServiceAdapter.service.subscribeChannel(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`, () => resolve(true), () => resolve(false))
    })
  }

  public async subscribeEvent(eventName: string, callback: FunctionType) {
    await PubSubServiceAdapter.service.subscribeEvent(eventName, callback)
  }

  public async unsubscribeEvent(eventName: string, callback: FunctionType) {
    await PubSubServiceAdapter.service.unsubscribeEvent(eventName, callback)
  }

  public async sendEvent(userId: string, eventName: string, payload: any = {}) {
    await PubSubServiceAdapter.service.sendEvent(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`, `${PUSHER_PREFIX.CLIENT_EVENT_PREFIX}${eventName}`, payload)
  }
}
