import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions'
import { Api } from '@baazi-games/js-api-services'
import { BadBeatSummaryData, InitialBadBeatSummaryData } from '../../screens/poker-tables/poker-modals/poker-modal-user-info'
import { Logger } from '@utils'

const CACHE_MAX_AGE = 0

const badBeatCounterActions = (self) => ({
  fetchBadBeatData: flow(function* ({ handsForRunScore }: { handsForRunScore: string }) {
    try {
      const payload = [{ key: 'hands_count_for_run_score', value: handsForRunScore }]
      const response = yield Api.getBadBeatInfo(payload)
      const data: any = response?.msg || {}
      if (data) {
        self.totalShowdownHands = data.totalShowdownHands
        self.recentBadBeatsReceived = data.recentBadBeatsReceived
        self.recentBadBeatsGiven = data.recentBadBeatsGiven
        self.totalBadBeatsGiven = data.totalBadBeatsGiven
        self.totalBadBeatsReceived = data.totalBadBeatsReceived
        self.recentPlatformBadBeats = data.recentPlatformBadBeats
        self.runMeterScore = data.runMeterScore
      }
    } catch (err) {
      Logger.log(`Fetch bad beat data: ${err}`)
    }
  }),

  getBadBeatSummaryData: flow(function* (userIds: number[], handsForRunScore = 10) {
    try {
      const userIdsParam = userIds.filter((userId) => {
        let dataRequired = false
        const lastUpdated = self.badBeatSummaryData?.[userId]?.lastUpdated || 0
        dataRequired = dataRequired || Date.now() - lastUpdated > CACHE_MAX_AGE
        return dataRequired
      })

      const params = { user_ids: userIdsParam, hands_count_for_run_score: handsForRunScore }

      if (userIdsParam.length) {
        const response = yield Api.getBadBeatSummary(params)
        const badBeatSummaryUsersData = response?.msg || {}

        if (badBeatSummaryUsersData) {
          Object.keys(badBeatSummaryUsersData).forEach((userId) => {
            const updatedData: BadBeatSummaryData = {
              runMeterValue: badBeatSummaryUsersData[userId].runMeterScore,
              badBeatsGiven: badBeatSummaryUsersData[userId].totalBadBeatsGiven,
              badBeatsReceived: badBeatSummaryUsersData[userId].totalBadBeatsReceived,
              showdownHands: badBeatSummaryUsersData[userId].totalShowdownHands,
            }
            if (self.badBeatSummaryData[userId]) {
              self.badBeatSummaryData = { ...self.badBeatSummaryData, [userId]: { ...self.badBeatSummaryData[userId], ...updatedData } }
            } else {
              self.badBeatSummaryData = { ...self.badBeatSummaryData, [userId]: { ...InitialBadBeatSummaryData, ...updatedData } }
            }
          })
        }
      }
    } catch (err) {
      Logger.log(`Fetch bad beat summary data: ${err}`)
    }
    return self.badBeatSummaryData
  }),

  setSelectedBadBeatTypeAndList: (type: string) => {
    let badBeatList: any[]
    self.selectedBadBeatType = type
    if (type === 'given') {
      badBeatList = self.recentBadBeatsGiven
    } else {
      badBeatList = self.recentBadBeatsReceived
    }
    self.selectedBadBeatList = badBeatList.slice(0, 5)
  },

  setInitialSelectedBadBeatTypeAndList: () => {
    let badBeatList = []
    if (self.recentBadBeatsReceived?.length > 0 && self.recentBadBeatsGiven?.length === 0) {
      self.selectedBadBeatType = 'received'
      self.isUserBadBeatAvailable = true
      badBeatList = self.recentBadBeatsReceived
    } else if (self.recentBadBeatsGiven?.length > 0) {
      self.selectedBadBeatType = 'given'
      self.isUserBadBeatAvailable = true
      badBeatList = self.recentBadBeatsGiven
    }

    self.selectedBadBeatList = badBeatList.slice(0, 5)
  },

  setBadBeatCommonModalVisibility: (visible = false, data = {}) => {
    self.badBeatCommonModalVisibility = { visible, data }
  },

  resetBadBeatCounterData: (isLogout = false) => {
    self.runMeterScore = 1
    self.totalShowdownHands = 0
    self.recentBadBeatsGiven = []
    self.recentBadBeatsReceived = []
    self.recentPlatformBadBeats = []
    self.selectedBadBeatList = []
    self.totalBadBeatsGiven = 0
    self.totalBadBeatsReceived = 0
    self.isUserBadBeatAvailable = false

    if (isLogout) {
      self.rootStore.AppStateStore.setBadBeatPageVisitCount(0)
      self.rootStore.AppStateStore.setIsBadBeatsUnlocked(false)
    }
  },
})
export const BadBeatCounterModel = types
  .model('BadBeatCounterStore')
  .volatile(() => ({
    runMeterScore: 1,
    totalShowdownHands: 0,
    recentBadBeatsGiven: [],
    recentBadBeatsReceived: [],
    recentPlatformBadBeats: [],
    totalBadBeatsGiven: 0,
    totalBadBeatsReceived: 0,
    badBeatCommonModalVisibility: {
      visible: false,
      data: {},
    },
    isUserBadBeatAvailable: false,
    selectedBadBeatType: 'given',
    selectedBadBeatList: [],
    badBeatSummaryData: {},
  }))
  .extend(withRootStore)
  .actions(badBeatCounterActions)
