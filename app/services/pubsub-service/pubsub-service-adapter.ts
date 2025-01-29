import { StoreRef } from '@models'
import { CentrifugeService, PUSHER_PREFIX, PusherService } from '@services'

export interface IPubSubService {
  connect: () => void

  subscribePrivateChannel: () => Promise<boolean>
  subscribePublicChannel: (channelName: string) => void
  subscribeEvent: (channelName: string, callback: PubSubEventCallbackType) => void
  subscribeEvents: (callback: PubSubEventCallbackType) => void

  sendEvent: (eventName: string, payload?: object) => void

  unsubscribeEvent: (channelName: string, eventName: string) => void
  unsubscribeEvents: (callback: PubSubEventCallbackType) => void
  unsubscribePrivateChannel: (channelName: string) => void
  unsubscribePublicChannel: (channelName: string) => Promise<void> | void

  subscribeChannel: (channelName: string) => Promise<void> | void
  unsubscribeChannel: (channelName: string) => Promise<void> | void

  unsubscribeAllChannels: () => void
  disconnect: () => void
}

// SERVICE CONSTANTS
export enum EVENT_CONSTANTS {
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
  CURRENT_OFC_STATS = 'current_ofc_stats',
  JOIN_TABLE_MISSION = 'join_table_missions',
}

export enum EVENT_SERVICES {
  pusher = 'pusher',
  centrifuge = 'centrifuge'
}

// SERVICE CONSTANTS
// export const EVENT_SERVICE_MAPPING = {
//   'current_leaderboard_rank': 'centrifuge',
//   'join_table': 'centrifuge',
//   'all_active_lb_data': 'centrifuge',
//   'current_leaderboard_stats': 'centrifuge',
//   'my_mission_earned_coins': 'pusher',
//   'user_mission_progress': 'pusher',
//   'user-mission-assigned-task': 'pusher',
//   'all-user-mission-info': 'pusher',
//   'join_table_ofc': 'pusher',
//   'current_ofc_stats': 'pusher',
//   'common': 'centrifuge'
// }

// export const PUSHER_PUBLIC_LB_CHANNEL = 'public-poker-app'

const pubSubService = PusherService
const primaryService = PusherService
const secondaryService = CentrifugeService

type ServiceType = typeof PusherService | typeof CentrifugeService

const getActiveServices = (): ServiceType[] => {
  const activeServices: ServiceType[] = []
  const isPusherEnabled = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.isPusherEnabled
  const isCentrifugeEnabled = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.isCentrifugeEnabled
  if (isPusherEnabled) {
    activeServices.push(primaryService)
  }
  if (isCentrifugeEnabled) {
    activeServices.push(secondaryService)
  }
  return activeServices
}

const getService = (eventName: string): ServiceType => {
  const eventServiceMapping = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.eventServiceMapping || {}
  return eventServiceMapping[eventName] === EVENT_SERVICES.centrifuge ? secondaryService : primaryService
}

// Service Implementation
export const PubSubService: IPubSubService = {

  connect: () => {
    const activeServices = getActiveServices()
    activeServices.forEach((service) => service.connect())
  },

  subscribePrivateChannel: async () => {
    const isPusherEnabled = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.isPusherEnabled
    if (isPusherEnabled) {
      return await pubSubService.subscribeChannel(`${PUSHER_PREFIX.CHANNEL_PREFIX}${StoreRef.store?.AuthStore.userId}`)
    }
    return true
  },

  subscribePublicChannel: (channelName: string) => {
    const publicEventServiceMapping = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.publicEventServiceMapping || {}
    const isPusherEnabledForPublicChannel = Object.values(publicEventServiceMapping).indexOf('pusher') !== -1
    if (isPusherEnabledForPublicChannel) {
      primaryService.subscribeChannel(channelName)
    } else {
      secondaryService.subscribeChannel(channelName)
    }

  },

  subscribeEvents: (callback: PubSubEventCallbackType) => {
    const activeServices = getActiveServices()
    activeServices.forEach((service) => {
      service.subscribeEvents(callback)
    })
  },

  subscribeEvent: (channelName: string, callback: PubSubEventCallbackType) => {
    const isCentrifugeEnabled = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.isCentrifugeEnabled
    if (isCentrifugeEnabled) {
      CentrifugeService?.subscribeSecondaryEvent(channelName, callback)
    }
  },

  unsubscribePrivateChannel: async (userId: string) => {
    await pubSubService.unsubscribeChannel(`${PUSHER_PREFIX.CHANNEL_PREFIX}${userId}`)
  },

  unsubscribePublicChannel: (channelName: string) => {
    const publicEventServiceMapping = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.publicEventServiceMapping || {}
    const isPusherEnabledForPublicChannel = Object.values(publicEventServiceMapping).indexOf('pusher') !== -1
    if (isPusherEnabledForPublicChannel) {
      primaryService.unsubscribeChannel(channelName)
    } else {
      secondaryService.unsubscribeChannel(channelName)
    }
  },

  unsubscribeEvents: (callback: PubSubEventCallbackType) => {
    pubSubService.unsubscribeEvents(callback)
  },

  unsubscribeEvent: (eventName: string, channelName: string) => {
    const isCentrifugeEnabled = StoreRef.store?.AppStaticConfigStore.pubSubEventsConfig.isCentrifugeEnabled
    if (isCentrifugeEnabled) {
      secondaryService.unsubscribeEvent(eventName, channelName)
    }
  },

  unsubscribeAllChannels: () => {
    const activeServices = getActiveServices()
    activeServices.forEach((service) => service.unsubscribeAllChannels())
  },

  disconnect: () => {
    const activeServices = getActiveServices()
    activeServices.forEach((service) => service.disconnect())
  },

  unsubscribeChannel: (channelName: string) => {
    const activeServices = getActiveServices()
    activeServices.forEach((service) => service.unsubscribeChannel(channelName))
  },

  subscribeChannel: (channelName: string) => {
    const activeServices = getActiveServices()
    activeServices.forEach((service) => service.subscribeChannel(channelName))
  },

  sendEvent: async (eventName: string, payload: object = {}) => {
    const service = getService(eventName)
    await service.sendEvent(eventName, payload)
  }

}
