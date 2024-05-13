import { flow, types } from 'mobx-state-tree'

import { Logger, TRACK_EVENTS, trackEventCleverTap, DATE_FORMAT, formatDate } from '@utils'
import { TOURNEY_TYPE } from '@constants'
import { Api } from '@services'

import { withRootStore } from '../extensions/with-root-store'
import { OFCRewardSavedData } from '../../screens/poker-tables/poker-table-view-ofc/components'

const transformMissionItem = (missionItem) => {
  return {
    id: missionItem.id,
    title: missionItem.title,
    description: missionItem.description,
    bigBlind: missionItem.big_blind,
    taskType: missionItem.task_level,
    rewardType: missionItem.reward_type,
    rewardsAmount: missionItem.rewards_amount || 0,
    endTime: missionItem.end_time,
    targetValue: missionItem.target_value || 0,
    currentProgress: missionItem.current_progress || 0,
    cashGameTypeId: missionItem.cash_game_type_id,
    miniGamesTypeId: missionItem.mini_game_type_id,
    minShieldScore: missionItem.min_shield_score,
    tournamentTypeId: missionItem.tournament_type_id
  }
}

const missionsActions = (self) => ({

  shouldShowMissionsDailyTaskModal () {
    if (self.modalLastSeenTimestamp) {
      const newDate: any = new Date()
      const lastDate: any = new Date(self.modalLastSeenTimestamp)
      // Check for a new calendar day
      const tempDate1: any = new Date(formatDate(newDate, DATE_FORMAT.YYYY_MM_DD))
      const tempDate2: any = new Date(formatDate(lastDate, DATE_FORMAT.YYYY_MM_DD))
      const differenceInMS = Math.abs(tempDate1 - tempDate2)
      const diffInDays = Math.floor(differenceInMS / (1000 * 60 * 60 * 24))

      // Check if minimum difference is 3 hours
      const diffInMilliseconds = Math.abs(newDate - lastDate)
      const diffInHours = Math.floor(diffInMilliseconds / (3600000))
      if (diffInDays >= 1 && diffInHours >= 3) {
        self.modalLastSeenTimestamp = new Date().toString()
        return true
      } else {
        return false
      }
    } else {
      self.modalLastSeenTimestamp = new Date().toString()
      return true
    }
  },

  setShowDailyTaskModal: (value : boolean) => {
    self.showDailyTaskModal = value && self.shouldShowMissionsDailyTaskModal()
  },

  setShowDailyTaskNudge: (value: boolean) => {
    self.showDailyTaskNudge = value
  },

  fetchActiveMissions: flow(function* () {
    try {
      const apiResp = yield Api.getActiveMissions()
      self.activeMissions = apiResp.msg
      if (self.activeMissions?.missions.length) {
        self.setShowDailyTaskModal(true)
        self.showDailyTaskModal && self.setShowDailyTaskNudge(true)
      }
    } catch (error) {
      Logger.log(error)
    }
  }),

  fetchRewardsWonForMissions: flow(function* () {
    try {
      const apiResp = yield Api.getEarnedRewardsForMissions()
      self.rewardsWon = apiResp.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  addMissionAssignedViaPusher: (data: any[]) => {
    if (data.length) {
      data.forEach((item) => self.activeMissions?.missions.push(transformMissionItem(item)))
    }
    self.activeMissions = Object.assign({}, self.activeMissions)
  },

  updateExistingMissionProgress: (data) => {
    self.activeMissions?.missions.forEach(item => {
      if (item.id === data.id) {
        item.currentProgress = data.current_progress
      }
    })
    self.activeMissions = Object.assign({}, self.activeMissions)
  },

  handleReconnectionClevertapEvent: (oldData : any, newData : any) => {
    let trackEvent = false
    const oldMissions = new Map(oldData.map(item => {
      return [item.id, item]
    }))
    const newMissions = new Map(newData.map(item => {
      return [item.id, item]
    }))
    if (oldData.length === newData.length) {
      for (const [key, value] of newMissions) {
        const oldMissionItem: any = oldMissions.get(key)
        if (oldMissionItem) {
          if (oldMissionItem.currentProgress < value['currentProgress']) {
            trackEvent = true
            break
          }
        } else {
          trackEvent = true
          break
        }
      }
    } else if (oldData.length > newData.length) {
      trackEvent = true
    }
    if (trackEvent) {
      trackEventCleverTap(TRACK_EVENTS.REFRESH_MISSIONS_ON_RECONNECTION, self.rootStore.AuthStore)
    }
  },

  updateUserMissionsInfo: (data) => {
    const newData = data.map(item => {
      return {
        id: item.id,
        title: item.title,
        description: item.description,
        bigBlind: item.big_blind,
        taskType: item.task_level,
        rewardType: item.reward_type,
        rewardsAmount: item.rewards_amount,
        endTime: item.end_time,
        targetValue: item.target_value,
        currentProgress: item.current_progress,
        cashGameTypeId: item.cash_game_type_id,
        miniGamesTypeId: item.mingame_type_id,
        tournamentTypeId: item.tournament_type_id
      }
    })
    self.handleReconnectionClevertapEvent(self.activeMissions.missions, newData)
    if (data?.length) {
      self.activeMissions.missions = newData
    }
    self.activeMissions = Object.assign({}, self.activeMissions)
  },

  getActiveMissionForTable: (roomId : any, nextMission: boolean) => {
    let mission = null
    let active = []
    const table = self.rootStore.PokerTables?.openTables.find((table) => table?.roomId === roomId)
    if (table) {
      const gameState = table?.c?.gameState
      const { isAllInFold, isZoomGame, gameBigBlind } = gameState
      const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
      const { missions } = self.activeMissions
      if (!nextMission) {
        active = missions?.filter(item => item.taskType !== 'ftd' && item.miniGamesTypeId === table.gameId && item.bigBlind === gameBigBlind && item.tournamentTypeId === tournamentTypeId && item.cashGameTypeId === table.coinTypeId)
      } else {
        active = missions?.filter(item => item.taskType !== 'ftd' && item.miniGamesTypeId === table.gameId && item.bigBlind === gameBigBlind && item.tournamentTypeId === tournamentTypeId && item.cashGameTypeId === table.coinTypeId && item.currentProgress !== item.targetValue)
      }
      if (active?.length) {
        mission = active.reduce(function (prev, curr) {
          return prev.targetValue < curr.targetValue ? prev : curr
        })
      }
      if (mission) {
        return mission.id
      } else {
        return null
      }
    }
  },

  removeAchievedMission: (missionId: number) => {
    self.activeMissions.missions = self.activeMissions.missions.filter(item => item.id !== missionId)
  },

  updateOfcCategoryRewards: (category: string, rewardData: OFCRewardSavedData) => {
    const currentRewardsData = self.ofcRewards[category]

    if (rewardData.slabNumber !== currentRewardsData?.slabNumber) {
      rewardData.hideUpcomingSlab = false
      rewardData.hideResetMessage = false
    }

    self.ofcRewards = { ...self.ofcRewards, [category]: { ...currentRewardsData, ...rewardData } }
  },

  updateOfcRewardsStatus: (data: ObjectType[]) => {
    const ofcRewardsStatus = {}
    data.forEach(item => {
      ofcRewardsStatus[item.category] = item
    })
    self.ofcRewardsStatus = { ...self.ofcRewardsStatus, ...ofcRewardsStatus }
  },

  clearMissionsData: () => {
    self.activeMissions = {}
    self.rewardsWon = {}
    self.showDailyTaskModal = false
    self.showDailyTaskNudge = false
    self.modalLastSeenTimestamp = ''
    self.ofcRewardsStatus = {}
    self.ofcRewards = {}
  },

  updateCurrentCoins: (coins: number) => {
    self.currentCoins = coins
  }

})

const missionsViews = (self: InstanceType<any>) => ({

  get isMissionEnabledForUser() {
    return (
      self.rootStore.AppStaticConfigStore?.missionsConfig?.missionsEnabled &&
      self.rootStore.AppStateStore.isUserEligibleForMissions &&
      !self.rootStore.UserStore.isPersonalisedTargetAvailable
    )
  },

  get isMissionNudgeActive() {
    return self.isMissionEnabledForUser && !self.showDailyTaskModal && self.showDailyTaskNudge
  }

})

export const MissionsModel = types
  .model('MissionsStore', {
    showDailyTaskNudge: types.optional(types.boolean, false),
    modalLastSeenTimestamp: types.optional(types.string, ''),
    lastDateOfcReward: types.optional(types.string, ''),
    hideUpcomingSlab: types.optional(types.boolean, true),
    hideResetMessageNotification: types.optional(types.boolean, true),
    currentCoins: types.optional(types.number, 0),
    ofcRewards: types.frozen({}),
  })
  .extend(withRootStore)
  .actions(missionsActions)
  .views(missionsViews)
  .volatile(() => ({
    activeMissions: {},
    rewardsWon: {},
    showDailyTaskModal: false,
    ofcRewardsStatus: {}
  }))
