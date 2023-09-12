import { flow, types } from 'mobx-state-tree'
import { Api } from '@services'

import { withRootStore } from '../extensions/with-root-store'
import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'

const missionsActions = (self) => ({

  handleDailyTaskModalDisplay: (show = false) => {
    if (show) {
      const shouldModalBeVisible = self.rootStore.AppStateStore.shouldShowMissionsDailyTaskModal()
      if (shouldModalBeVisible) {
        self.showDailyTaskModal = true
      }
    } else {
      self.showDailyTaskModal = false
    }
  },

  sortMissionsList: (a, b) => {
    const aProgress = (a.currentProgress / a.targetValue) * 100
    const bProgress = (b.currentProgress / b.targetValue) * 100
    if (aProgress > bProgress) {
      return -1
    } else if (aProgress === bProgress) {
      const aDate =
        new Date(a.endTime).getTime() - new Date(a.endTime).getTime()
      const bDate =
        new Date(b.endTime).getTime() - new Date(a.endTime).getTime()
      if (aDate > bDate) {
        return 1
      } else {
        return -1
      }
    } else {
      return 1
    }
  },

  sortRewardsList: (a, b) => {
    const aDate =
      new Date(a.creditDate).getTime() - new Date(a.creditDate).getTime()
    const bDate =
      new Date(b.creditDate).getTime() - new Date(a.creditDate).getTime()
    if (aDate < bDate) {
      return 1
    } else {
      return -1
    }
  },

  fetchActiveMissions: flow(function* () {
    try {
      const apiResp = yield Api.getActiveMissions()
      self.activeMissions = apiResp.msg
      if (self.activeMissions?.missions.length) {
        self.handleDailyTaskModalDisplay(true)
        self.activeMissions?.missions.sort(self.sortMissionsList)
        self.rootStore.AppStateStore.setShowMissionsNewTag(true)
      }
    } catch (error) {
      Logger.log(error)
    }
  }),

  fetchRewardsWonForMissions: flow(function* () {
    try {
      const apiResp = yield Api.getEarnedRewardsForMissions()
      self.rewardsWon = apiResp.msg
      self.rewardsWon?.earnedRewards.sort(self.sortRewardsList)
    } catch (error) {
      Logger.log(error)
    }
  }),

  updateNewUserMission: (data: any[]) => {
    if (data.length) {
      data.forEach((item) => {
        self.activeMissions?.missions.push({
          id: item.id,
          title: item.title,
          description: item.description,
          bigBlind: item.big_blind,
          taskType: item.task_level,
          rewardType: item.reward_type,
          rewardsAmount: item.rewards_amount,
          endTime: item.end_time,
          targetValue: item.target_value || 0,
          currentProgress: item.current_progress || 0,
          cashGameTypeId: item.cash_game_type_id,
          miniGamesTypeId: item.mini_game_type_id,
          minShieldScore: item.min_shield_score
        })
      })
    }
    self.activeMissions = Object.assign({}, self.activeMissions)
  },

  updateUserMission: (data) => {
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
        miniGamesTypeId: item.mingame_type_id
      }
    })
    self.handleReconnectionClevertapEvent(self.activeMissions.missions, newData)
    if (data?.length) {
      self.activeMissions.missions = newData
    }
    self.activeMissions?.missions.sort(self.sortMissionsList)
    self.activeMissions = Object.assign({}, self.activeMissions)
  },

  getActiveMissionForTable: (roomId : any, nextMission: boolean) => {
    let mission = null
    let active = []
    const table = self.rootStore.PokerTables?.openTables.find((table) => table?.roomId === roomId)
    if (table) {
      const gameState = table?.c?.gameState
      const { gameBigBlind } = gameState
      const { missions } = self.activeMissions
      if (!nextMission) {
        active = missions?.filter(item => item.taskType !== 'ftd' && item.miniGamesTypeId === table.gameId && item.bigBlind === gameBigBlind && item.cashGameTypeId === table.coinTypeId)
      } else {
        active = missions?.filter(item => item.taskType !== 'ftd' && item.miniGamesTypeId === table.gameId && item.bigBlind === gameBigBlind && item.cashGameTypeId === table.coinTypeId && item.currentProgress !== item.targetValue)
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
  }
})

export const MissionsModel = types
  .model('MissionsStore')
  .extend(withRootStore)
  .actions(missionsActions)
  .volatile(() => ({
    activeMissions: {},
    rewardsWon: {},
    showDailyTaskModal: false
  }))
