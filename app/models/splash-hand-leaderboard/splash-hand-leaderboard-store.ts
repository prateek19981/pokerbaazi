import { API_OK, Api, ErrorHandler } from '@services'
import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'
import { FilterDetail, defaultFilterValues } from './splash-hand-leaderboard-filter'

interface Winner {
  rank: number,
  avatar: number,
  userName: string,
  userId: number,
  splashNumber: number
}

interface SplashWinningsItem {
  handTime: string,
  minigamesType: string,
  minigameTypeId: number,
  bigBlind: number,
  smallBlind: number,
  isMegaSplash: boolean,
  totalSplashAmount: number,
  handId: number,
  winners: Winner[],
}

export const SplashHandLeaderboardModel = types
  .model('SplashHandLeaderboard')
  .props({
    filterDetails: types.optional(FilterDetail, defaultFilterValues),
  })
  .extend(withRootStore)
  .volatile(() => ({
    globalSplashList: [],
    userSplashList: [],
    isGlobalSplashListError: false,
    isGlobalSplashListFetching: false,
    isUserSplashListError: false,
    isUserSplashListFetching: false,
  }))
  .actions(self => ({
    setGlobalSplashList: (list: SplashWinningsItem[]) => {
      self.globalSplashList = list
    },

    clearGlobalSplashList: () => {
      self.globalSplashList = []
    },

    setUserSplashList: (list: SplashWinningsItem[]) => {
      self.userSplashList = list
    },

    clearUserSplashList: () => {
      self.userSplashList = []
    },

  }))
  .actions(self => ({
    fetchGlobalSplashList: flow(function* () {
      try {
        self.isGlobalSplashListFetching = true
        const result = yield Api.getGlobalSplashWinners(self.filterDetails.getPayload)
        if (result?.msg?.list) {
          self.setGlobalSplashList(result.msg.list)
        }
        self.globalSplashList.length === 0 ? self.isGlobalSplashListError = true : self.isGlobalSplashListError = false
      } catch (e) {
        self.isGlobalSplashListError = true
        ErrorHandler.log(`SplashHandLeaderboard::fetchGlobalSplashList - ${e}`)
      }
      self.isGlobalSplashListFetching = false
    }),

    fetchUserSplashList: flow(function* () {
      try {
        self.isUserSplashListFetching = true
        const result = yield Api.getMySplashWinnings(self.filterDetails.getPayload)
        if (result?.msg?.list) {
          self.setUserSplashList(result.msg.list)
        }
        self.userSplashList.length === 0 ? self.isUserSplashListError = true : self.isUserSplashListError = false
      } catch (e) {
        self.isUserSplashListError = true
        ErrorHandler.log(`SplashHandLeaderboard::fetchUserSplashList - ${e}`)
      }
      self.isUserSplashListFetching = false
    }),

    fetchTableSplashStats: flow(function* (payload) {
      try {
        const result = yield Api.getTableSplashStats(payload)
        if (result.kind === API_OK) {
          return result.msg.list
        }
        return []
      } catch (e) {
        ErrorHandler.log(`SplashHandLeaderboard::fetchTableSplashStats - ${e}`)
      }
    })

  }))
