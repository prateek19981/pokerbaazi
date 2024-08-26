import { API_OK, Api, ErrorHandler } from '@services'
import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'
import { FilterDetail, defaultFilterValues } from './splash-hand-leaderboard-filter'

interface Winner {
  rank: number
  avatar: number
  userName: string
  userId: number
  splashNumber: number
}

interface SplashWinningsItem {
  handTime: string
  minigamesType: string
  minigameTypeId: number
  bigBlind: number
  smallBlind: number
  isMegaSplash: boolean
  totalSplashAmount: number
  handId: number
  winners: Winner[]
}

export const SplashHandLeaderboardModel = types
  .model('SplashHandLeaderboard')
  .props({
    filterDetails: types.optional(FilterDetail, defaultFilterValues)
  })
  .extend(withRootStore)
  .volatile(() => ({
    globalSplashList: [] as SplashWinningsItem[],
    userSplashList: [] as SplashWinningsItem[],
    isGlobalSplashListLoading: false,
    isUserSplashListLoading: false
  }))
  .actions((self) => ({
    setGlobalSplashList: (list: SplashWinningsItem[]) => {
      self.globalSplashList = list
    },
    setUserSplashList: (list: SplashWinningsItem[]) => {
      self.userSplashList = list
    },
    clearList: () => {
      self.userSplashList = []
      self.globalSplashList = []
    }
  }))
  .actions((self) => ({
    fetchGlobalSplashList: flow(function *() {
      try {
        self.isGlobalSplashListLoading = true
        const result = yield Api.getGlobalSplashWinners(self.filterDetails.getPayload)
        if (result?.msg?.list) {
          self.setGlobalSplashList(result.msg.list)
        }
      } catch (e) {
        ErrorHandler.log(`SplashHandLeaderboard::fetchGlobalSplashList - ${e}`)
      }
      self.isGlobalSplashListLoading = false
    }),

    fetchUserSplashList: flow(function *() {
      try {
        self.isUserSplashListLoading = true
        const result = yield Api.getMySplashWinnings(self.filterDetails.getPayload)
        if (result?.msg?.list) {
          self.setUserSplashList(result.msg.list)
        }
      } catch (e) {
        ErrorHandler.log(`SplashHandLeaderboard::fetchUserSplashList - ${e}`)
      }
      self.isUserSplashListLoading = false
    }),

    fetchTableSplashStats: flow(function *(payload: any) {
      try {
        const result = yield Api.getTableSplashStats(payload)
        if (result?.kind === API_OK) {
          return result.msg || {}
        }
        return []
      } catch (e) {
        ErrorHandler.log(`SplashHandLeaderboard::fetchTableSplashStats - ${e}`)
      }
    })
  }))
