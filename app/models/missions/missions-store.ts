import { flow, types } from 'mobx-state-tree'

import { Logger, TRACK_EVENTS, trackEventCleverTap, DATE_FORMAT, formatDate } from '@utils'
import { MISSIONS_TASK_TYPES, TOURNEY_TYPE } from '@constants'
import { Api } from '@services'

import { withRootStore } from '../extensions/with-root-store'
import { OFCRewardSavedData } from '../../screens/poker-tables/poker-table-view-ofc/components'
import { Mission } from '@components'

const transformMissionItem = (missionItem) => ({
  id: missionItem.id,
  title: missionItem.title,
  taskType: missionItem.task_type,
  rewardType: missionItem.reward_type,
  rewardAmount: missionItem.reward_amount || 0,
  endTime: missionItem.end_time,
  targetValue: missionItem.target_value || 0,
  currentProgress: missionItem.current_progress || 0,
  coinType: missionItem.coin_type,
  miniGameTypeId: missionItem.mini_game_type_id,
  minShieldScore: missionItem.min_shield_score,
  tournamentTypeId: missionItem.tournament_type_id,
  gameType: missionItem.game_type,
  stakesDetails: {
    bigBlinds: missionItem?.stakes_detail?.big_blinds || missionItem?.stake_details?.big_blinds
  },
  minBuyInAmount: missionItem?.stakes_detail?.min_buy_in_amount || missionItem?.stake_details?.min_buy_in_amount,
  userName: missionItem?.user_name
})

const missionsActions = (self) => ({

  /* has one day passed after showing */
  shouldShowMissionsDailyTaskModal (lastSeenTimestamp: string, updateTimestampCallback: (newTimeStamp: string) => void) {
    if (lastSeenTimestamp) {
      const newDate: any = new Date()
      const lastDate: any = new Date(lastSeenTimestamp)
      // Check for a new calendar day
      const tempDate1: any = new Date(formatDate(newDate, DATE_FORMAT.YYYY_MM_DD))
      const tempDate2: any = new Date(formatDate(lastDate, DATE_FORMAT.YYYY_MM_DD))
      const differenceInMS = Math.abs(tempDate1 - tempDate2)
      const diffInDays = Math.floor(differenceInMS / (1000 * 60 * 60 * 24))

      // Check if minimum difference is 3 hours
      const diffInMilliseconds = Math.abs(newDate - lastDate)
      const diffInHours = Math.floor(diffInMilliseconds / (3600000))
      if (diffInDays >= 1 && diffInHours >= 3) {
        updateTimestampCallback(new Date().toString())
        // self.modalLastSeenTimestamp = new Date().toString()
        return true
      } else {
        return false
      }
    } else {
      updateTimestampCallback(new Date().toString())
      // self.modalLastSeenTimestamp = new Date().toString()
      return true
    }
  },

  updateModalTimestamp: (newTimestamp: string) => {
    self.modalLastSeenTimestamp = newTimestamp
  },

  updateBirthdayTimestamp: (newTimestamp: string) => {
    self.birthdayLastSeenTimestamp = newTimestamp
  },

  /* check the daily logic when we want it with value override */
  setShowDailyTaskModal: (value: boolean) => {
    self.showDailyTaskModal = value && self.shouldShowMissionsDailyTaskModal(self.modalLastSeenTimestamp, self.updateModalTimestamp)
  },

  /* show the daily task nudge */
  setShowDailyTaskNudge: (value: boolean) => {
    self.showDailyTaskNudge = value
  },

  /* check the daily logic when we want it with value override */
  setShowBirthdayTaskModal: (value: boolean) => {
    self.showBirthdayTaskModal = value && self.shouldShowMissionsDailyTaskModal(self.birthdayLastSeenTimestamp, self.updateBirthdayTimestamp)
  },

  /* show the birthday task nudge */
  setShowBirthdayTaskNudge: (value: boolean) => {
    self.showBirthdayTaskNudge = value
  },

  /* fetchActiveMissions */
  fetchActiveMissions: flow(function *() {
    try {
      const apiResp = yield Api.getActiveMissions()
      self.activeMissions = apiResp.msg
      self.birthdayMission = apiResp.msg.birthdayMission
      self.userName = apiResp.msg.userName
      if (Object.keys(self.birthdayMission).length > 0) {
        self.setShowBirthdayTaskModal(true)
        self.showBirthdayTaskModal && self.setShowBirthdayTaskNudge(true)
      } else if (self.activeMissions?.missions.length) {
        self.setShowDailyTaskModal(true)
        self.showDailyTaskModal && self.setShowDailyTaskNudge(true)
      }
      self.missionsCount = self.activeMissions?.missions.length || 0
      return apiResp.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  /* fetchRewardsWonForMissions */
  fetchRewardsWonForMissions: flow(function *() {
    try {
      const apiResp = yield Api.getEarnedRewardsForMissions()
      self.rewardsWon = apiResp.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  /* push new missions data to activemission.mission from <PUSHER DATA> 'user-mission-assigned-task' */
  addMissionAssignedViaPusher: (data: any[]) => {
    if (data.length) {
      data.forEach((item) => self.activeMissions?.missions.push(transformMissionItem(item)))
    }
    self.activeMissions = Object.assign({}, self.activeMissions)
  },

  /* chunk Update mission data in activemission.mission from <PUSHER DATA> user_mission_progress */
  updateExistingMissionProgress: (data) => {
    self.activeMissions?.missions.forEach(item => {
      if (item.id === data.id) {
        item.currentProgress = data.current_progress
      }
    })
    self.activeMissions = Object.assign({}, self.activeMissions)
  },

  /*
  Check if there are any new missions, if any missions have been removed, or if the progress of any mission has increased.
  */
  handleReconnectionClevertapEvent: (oldData: any, newData: any) => {
    let trackEvent = false
    const oldMissions = new Map(oldData.map(item => [item.id, item]))
    const newMissions = new Map(newData.map(item => [item.id, item]))
    if (oldData.length === newData.length) {
      for (const [key, value] of newMissions) {
        const oldMissionItem: any = oldMissions.get(key)
        if (oldMissionItem) {
          if (oldMissionItem.currentProgress < value.currentProgress) {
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

  /* get all mission data from <PUSHER DATA> 'all-user-mission-info' */
  updateUserMissionsInfo: (data) => {
    const newData = data.map(transformMissionItem)
    self.handleReconnectionClevertapEvent(self.activeMissions.missions, newData)
    if (data?.length) {
      self.activeMissions.missions = newData
    }
    self.activeMissions = Object.assign({}, self.activeMissions)
  },

  /*
    returns mission id of an active mission.
    roomId : current room ID,
    nextMission: wether mission is achieved, if it is , then return next mission id, skips current one.
    tournamentBuyInAmount: needed for tournamnet case.
  */
  getActiveMissionForTable: (roomId: any, nextMission: boolean, tournamentBuyInAmount: number) => {
    let mission = null
    let active = []
    const table = self.rootStore.PokerTables?.openTables?.find((table) => table?.roomId === roomId)
    if (table) {
      const gameState = table?.c?.gameState
      const tableType = gameState?.isTourney ?  'tournament' : 'cash'
      const { isAllInFold, isZoomGame, gameBigBlind, isSng, isTourney, isFreeRollTourney } = gameState
      const tournamentTypeId = isAllInFold
        ? TOURNEY_TYPE.ALL_IN
        : isZoomGame
          ? TOURNEY_TYPE.ZOOM
          : TOURNEY_TYPE.CASH
      const { missions } = self.activeMissions
      active = missions?.filter((item: Mission) => {
        const excludeCurrentMission = !nextMission ? true : item.currentProgress !== item.targetValue
        const isCashGameMissionActive = ((item.gameType === 'cash' && tableType === 'cash') && item.miniGameTypeId === table.gameId && item.stakesDetails?.bigBlinds?.includes(gameBigBlind) && item.tournamentTypeId === tournamentTypeId && item.coinType === table.coinTypeId)

        const isSngMissionActive = (item.gameType === 'sng' && isSng && item.minBuyInAmount <= tournamentBuyInAmount && item.miniGameTypeId === table.gameId)
        const isTournamentMissionActive = ((item.gameType === 'tournament' && tableType === 'tournament') && !isSng && !isFreeRollTourney && isTourney && item.minBuyInAmount <= tournamentBuyInAmount && item.miniGameTypeId === table.gameId)

        return excludeCurrentMission && item.taskType === MISSIONS_TASK_TYPES.GAME && (
          isCashGameMissionActive || isSngMissionActive || isTournamentMissionActive)
      })
      Logger.log(`[MISSIONS]: All Missions: \n ${JSON.stringify(missions)}`)
      Logger.log(`[MISSIONS]: Currently ${active?.length} active missions on table with room Id : ${roomId}: \n ${JSON.stringify(active)}`)
      if (active?.length) { /** mission with least target */
        mission = active.reduce((prev, curr) => prev.targetValue < curr.targetValue ? prev : curr)
      }
      Logger.log(`[MISSIONS]: Showing mission on table : \n ${JSON.stringify(mission)}`)
      return mission ? mission.id : null
    }
  },

  /* removeAchievedMission */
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
    self.birthdayMission = {}
    self.rewardsWon = {}
    self.showDailyTaskModal = false
    self.showDailyTaskNudge = false
    self.showBirthdayTaskModal = false
    self.showBirthdayTaskNudge = false
    self.missionsCount = 0
    self.modalLastSeenTimestamp = ''
    self.birthdayLastSeenTimestamp = ''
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
      !self.rootStore.UserStore.isPersonalisedTargetAvailable
    )
  },

  get isMissionNudgeActive() {
    return self.isMissionEnabledForUser && !self.showDailyTaskModal && self.showDailyTaskNudge
  },

  get isBirthdayTaskNudgeActive(){
    return !self.showBirthdayTaskModal && self.showBirthdayTaskNudge && (Object.keys(self.birthdayMission).length > 0)
  }

})

export const MissionsModel = types
  .model('MissionsStore', {
    showDailyTaskNudge: types.optional(types.boolean, false),
    showBirthdayTaskNudge: types.optional(types.boolean, false),
    modalLastSeenTimestamp: types.optional(types.string, ''),
    birthdayLastSeenTimestamp: types.optional(types.string, ''),
    lastDateOfcReward: types.optional(types.string, ''),
    hideUpcomingSlab: types.optional(types.boolean, true),
    hideResetMessageNotification: types.optional(types.boolean, true),
    currentCoins: types.optional(types.number, 0),
    ofcRewards: types.frozen({}),
    userName: types.optional(types.string, '')
  })
  .extend(withRootStore)
  .actions(missionsActions)
  .views(missionsViews)
  .volatile(() => ({
    activeMissions: {
      isMissionAssignedInLifetime: false
    },
    birthdayMission: {},
    rewardsWon: {},
    showDailyTaskModal: false,
    showBirthdayTaskModal: false,
    ofcRewardsStatus: {},
    missionsCount: 0
  }))
