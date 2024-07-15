import { PusherService } from '@services'

export interface IPubSubService {
  connect: () => void
  disconnect: () => void
  subscribeChannel: (channelName: string) => Promise<boolean>
  unsubscribeChannel: (channelName: string) => void
  subscribeEvent: (eventName: string, callback: FunctionType) => void
  unsubscribeEvent: (eventName: string, callback: FunctionType) => void
  sendEvent: (channelName: string, eventName: string, payload?: any) => void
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
  PUSHER_GET_MISSION_INFO = 'all-user-mission-info',
  PUSHER_JOIN_TABLE_OFC = 'join_table_ofc',
  PUSHER_CURRENT_OFC_STATS = 'current_ofc_stats'
}

export enum PUSHER_PREFIX {
  CHANNEL_PREFIX = 'private-',
  CLIENT_EVENT_PREFIX = 'client-'
}

const service = PusherService

// Service Implementation
export const PubSubService: IPubSubService = {

  connect: async () => {
    await service.connect()
  },

  disconnect: async() => {
    await service.disconnect()
  },

  unsubscribeChannel: async (userId: string) => {
    await service.unsubscribeChannel(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`)
  },

  subscribeChannel: async (userId: string) => {
    return new Promise ((resolve) => {
      service.subscribeChannel(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`, () => resolve(true), () => resolve(false))
    })
  },

  subscribeEvent: (eventName: string, callback: FunctionType) => {
    service.subscribeEvent(eventName, callback)
  },

  unsubscribeEvent: (eventName: string, callback: FunctionType) => {
    service.unsubscribeEvent(eventName, callback)
  },

  sendEvent: async (userId: string, eventName: string, payload: any = {}) => {
    await service.sendEvent(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`, `${PUSHER_PREFIX.CLIENT_EVENT_PREFIX}${eventName}`, payload)
  }

}
