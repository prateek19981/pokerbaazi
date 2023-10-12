import { flow, types } from 'mobx-state-tree'
import { Api } from '@services'

import { withRootStore } from '../extensions/with-root-store'
import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { TOURNEY_TYPE } from '@constants'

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

  fetchActiveMissions: flow(function* () {
    try {
      const apiResp = yield Api.getActiveMissions()
      self.activeMissions = apiResp.msg
      if (self.activeMissions?.missions.length) {
        self.handleDailyTaskModalDisplay(true)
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

  transformMissionItem: (missionItem) => {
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
  },

  addMissionAssignedViaPusher: (data: any[]) => {
    if (data.length) {
      data.forEach((item) => {
        self.activeMissions?.missions.push(self.transformMissionItem(item))
      })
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
