import { flow, types } from 'mobx-state-tree'
import { Api } from '../../services/account-api'
import { withRootStore } from '../extensions/with-root-store'

const initialState = {
  currentStatus: [],
  individualStatus: [],
  Beginner: {},
  badgeAchieved: [],
  totalRecords: 0,
  badgesEarnedByUser: [],
  userBadgeProgressInfo: [],
  userBadgeModalData: {},
  isLoading: false,
}

export const PokerSchoolBadgeModel = types
  .model('PokerSchoolFeeds', {})
  .extend(withRootStore)
  .volatile(() => ({
    currentStatus: [],
    individualStatus: [],
    Beginner: {},
    badgeAchieved: [],
    totalRecords: 0,
    badgesEarnedByUser: [],
    userBadgeProgressInfo: [],
    userBadgeModalData: {},
    isLoading: false,
  }))
  .actions((self) => ({
    getBadgeModalData(data, type) {
      if (type === 'View Badge') {
        self.userBadgeModalData = self.badgesEarnedByUser.find((item) => item.badgeName === data.badgeName)
      } else {
        self.userBadgeModalData = self.badgeAchieved[0]
      }
    },
  }))
  .actions((self) => ({
    fetchHeaderBadge: flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getPokerSchoolBadgeHeader()
        self.currentStatus = msg.currentStatus
        self.individualStatus = msg.individualStatus
      } catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'getPokerSchoolBadgeHeaderFailed',
          sentryLogText: 'getPokerSchoolBadgeHeaderFailed',
        })
      }
    }),

    fetchEarnedBadge: flow(function* () {
      try {
        const { msg } = yield Api.getPokerSchoolEarnedBadge()
        self.badgesEarnedByUser = msg.earnedBadge
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getSchoolEarnedBadgeFailed', sentryLogText: 'getSchoolEarnedBadgeFailed' })
      }
    }),

    fetchUserBadgeInfo: flow(function* () {
      try {
        self.isLoading = true
        const { msg } = yield Api.getPokerSchoolBadgeInfo()
        self.userBadgeProgressInfo = msg.userBadgeProgressInfo
        self.isLoading = false
      } catch (error) {
        self.isLoading = false
        self.rootStore.showApiError({
          error,
          defaultError: 'getPokerSchoolBadgeInfoFailed',
          sentryLogText: 'getPokerSchoolBadgeInfoFailed',
        })
      }
    }),

    getEarnedBadge() {
      self.badgeAchieved = self.rootStore.PokerSchoolStore.Courses.badgeAchieved.length
        ? self.rootStore.PokerSchoolStore.Courses.badgeAchieved
        : self.rootStore.PokerSchoolStore.Quiz.badgeAchieved
      self.getBadgeModalData(self.badgeAchieved, null)
    },

    resetBadgeAchieved: () => {
      self.badgeAchieved = []
    },

    clearBadgeData: () => {
      Object.keys(initialState).forEach((key) => {
        self[key] = initialState[key]
      })
    },
  }))
