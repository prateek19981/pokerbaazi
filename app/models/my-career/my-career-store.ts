import { Sentry } from '@services'
import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { DIALOG_STATE, SNACKBAR_STATUS } from '@constants'

export const MyCareerModel = types
  .model('MyCareer')
  .extend(withRootStore)
  .volatile(() => ({
    isStatsLoading: {
      cash: true,
      tournament: true
    },
    data: {
      cash: {},
      tournament: {}
    },
    filter: {},
    noStatisticFound: false,
    statsLoadingUsers: {},
  }))
  .actions((self) => ({
    setStatsLoading: (gameType: string, value: boolean) => {
      self.isStatsLoading = { ...self.isStatsLoading, [gameType]: value }
    },
    pushLoadingUsers: (userId: any, gameType: string) => {
      if (!self.statsLoadingUsers[userId]) {
        self.statsLoadingUsers = { ...self.statsLoadingUsers, [userId]: { [gameType]: true } }
      }
      else {
        self.statsLoadingUsers = { ...self.statsLoadingUsers, [userId]: { ...self.statsLoadingUsers[userId], [gameType]: true } }
      }
    }
  }))
  .actions((self) => ({
    setFilter: (gameType: string, miniGameType: number) => {
      self.filter = { ...self.filter, [gameType]: miniGameType }
    },

    getMyCareerStats: flow(function* (screenId: string, gameType: string, userId: any, miniGameType = [], noToaster = false) {
      const tempUserId = userId
      const payload = { gameType, userId: userId.join(), miniGameType: miniGameType.join() }
      try {
        self.setStatsLoading(gameType, true)
        const { msg } = yield Api.getMyCareerStats(payload)
        const { userData } = msg
        self.data[gameType] = userData || {}
        self.noStatisticFound = false
        self.setStatsLoading(gameType, false)
        self.pushLoadingUsers(tempUserId, gameType)
        return self.data
      } catch (error) {
        self.data[gameType] = {}
        self.noStatisticFound = [121, 103].includes(error.code)
        if (!noToaster) {
          if (error.code === 121) {
            self.rootStore.ToasterStore.showDialog({
              id: screenId,
              status: DIALOG_STATE.NONE,
              header: 'accountApi.noCareerStatisticsFoundHeader',
              message: 'accountApi.noCareerStatisticsFoundMessage'
            })
          } else {
            self.rootStore.showApiError({ error, defaultError: 'getMyCareerStatsFailed', sentryLogText: 'getMyCareerStats' })
          }
        }
        self.setStatsLoading(gameType, false)
        return self.data
      }
    })
  }))
