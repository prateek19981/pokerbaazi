import { PusherService } from '@services'

export interface IPubSubService {
  connect: () => void

  subscribePrivateChannel: (channelName: string) => Promise<boolean>
  subscribePublicChannel: (channelName: string) => Promise<boolean>
  subscribeEvents: (callback: PubSubEventCallbackType) => void

  sendEvent: (channelName: string, eventName: string, payload?: any) => void

  unsubscribeEvents: (callback: PubSubEventCallbackType) => void
  unsubscribePrivateChannel: (channelName: string) => void
  unsubscribePublicChannel: (channelName: string) => Promise<void>

  unsubscribeAllChannels: () => void
  disconnect: () => void
}

// SERVICE CONSTANTS
export enum PUSHER_EVENT_CONSTANTS {
  CURRENT_LEADERBOARD_RANK = 'current_leaderboard_rank_v2',
  JOIN_TABLE = 'join_table',
  ALL_ACTIVE_LB_DATA = 'all_active_lb_data',
  CURRENT_LEADERBOARD_STATS = 'current_leaderboard_stats_v2',
  LEADERBOARD_WINNERS = 'leaderboard_winners',
  LEADERBOARD_TOP_PLAYERS = 'leaderboard_top_players',
  MY_MISSION_EARNED_COINS = 'my_mission_earned_coins',
  USER_MISSION_PROGRESS = 'user_mission_progress',
  USER_MISSION_ASSIGNED_TASK = 'user-mission-assigned-task',
  ALL_USER_MISSION_INFO = 'all-user-mission-info',
  JOIN_TABLE_OFC = 'join_table_ofc',
  CURRENT_OFC_STATS = 'current_ofc_stats'
}

export enum PUSHER_PREFIX {
  CHANNEL_PREFIX = 'private-',
  CLIENT_EVENT_PREFIX = 'client-'
}

export const PUSHER_PUBLIC_LB_CHANNEL = 'public-poker-app'

const service = PusherService

// Service Implementation
export const PubSubService: IPubSubService = {

  connect: async () => {
    await service.connect()
  },

  subscribePrivateChannel: async (userId: string) => {
    return await service.subscribeChannel(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`)
  },

  subscribePublicChannel: async (channelName: string) => {
    return await service.subscribeChannel(channelName)
  },

  subscribeEvents: (callback: PubSubEventCallbackType) => {
    service.subscribeEvents(callback)
  },

  unsubscribePrivateChannel: async (userId: string) => {
    await service.unsubscribeChannel(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`)
  },

  unsubscribePublicChannel: async (channelName: string) => {
    await service.unsubscribeChannel(channelName)
  },

  unsubscribeEvents: (callback: PubSubEventCallbackType) => {
    service.unsubscribeEvents(callback)
  },

  sendEvent: async (userId: string, eventName: string, payload: any = {}) => {
    await service.sendEvent(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`, `${PUSHER_PREFIX.CLIENT_EVENT_PREFIX}${eventName}`, payload)
  },

  unsubscribeAllChannels: async() => {
    service.unsubscribeAllChannels()
  },

}
