import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions'
import { Api } from '@baazi-games/js-api-services'
import { Sentry } from '@baazi-games/rn-services-sentry'

const badBeatCounterActions = (self) => ({
  fetchBadBeatData: flow(function* () {
    try {
      const response = yield Api.getBadBeatInfo()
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
      Sentry.log(`Fetch bad beat data: ${err}`)
    }
  }),

  setSelectedBadBeatTypeAndList: (type: string) => {
    let badBeatList = []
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
      self.isPlatformBadBeatAvailable = false
      badBeatList = self.recentBadBeatsReceived
    } else if (self.recentBadBeatsGiven?.length > 0) {
      self.selectedBadBeatType = 'given'
      self.isPlatformBadBeatAvailable = false
      badBeatList = self.recentBadBeatsGiven
    } else if (self.recentPlatformBadBeats.length > 0) {
      self.isPlatformBadBeatAvailable = true
      badBeatList = self.recentPlatformBadBeats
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
    self.totalBadBeatsGiven = 0
    self.totalBadBeatsReceived = 0
    self.isPlatformBadBeatAvailable = false
    self.selectedBadBeatList = []

    if (isLogout) {
      self.rootStore.AppStateStore.setBadBeatPageVisitCount(0)
      self.rootStore.AppStateStore.setIsBadBeatsUnlocked(false)
    }
  }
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
    isPlatformBadBeatAvailable: false,
    selectedBadBeatType: 'given',
    selectedBadBeatList: []
  }))
  .extend(withRootStore)
  .actions(badBeatCounterActions)
