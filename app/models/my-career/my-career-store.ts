import { flow, types } from 'mobx-state-tree'

import { DIALOG_STATE } from '@constants'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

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
    pushLoadingUsers: (userIds: any, gameType: string) => {
      userIds.forEach(userId => {
        if (!self.statsLoadingUsers[userId]) {
          self.statsLoadingUsers = { ...self.statsLoadingUsers, [userId]: { [gameType]: true } }
        } else {
          self.statsLoadingUsers = { ...self.statsLoadingUsers, [userId]: { ...self.statsLoadingUsers[userId], [gameType]: true } }
        }
      })
    }
  }))
  .actions((self) => ({
    setFilter: (gameType: string, miniGameType: number) => {
      self.filter = { ...self.filter, [gameType]: miniGameType }
    },

    getMyCareerStats: flow(function* (gameType: string, userIds: any, miniGameType = [], noToaster = false) {
      try {
        userIds = userIds.filter(userId => userId)
        if (userIds?.length) {
          const payload = { gameType, userId: userIds.join(), miniGameType: miniGameType.join() }

          self.setStatsLoading(gameType, true)
          const { msg } = yield Api.getMyCareerStats(payload)
          const { userData } = msg
          self.data[gameType] = userData || {}
          self.noStatisticFound = false
          self.setStatsLoading(gameType, false)
          self.pushLoadingUsers(userIds, gameType)
        }
        return self.data
      } catch (error) {
        self.data[gameType] = {}
        self.noStatisticFound = [121, 103].includes(error.code)
        if (!noToaster) {
          if (error.code === 121) {
            self.rootStore.ToasterStore.showDialog({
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
