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
    noStatisticFound: false
  }))
  .actions((self) => ({
    setStatsLoading: (gameType: string, value: boolean) => {
      self.isStatsLoading = { ...self.isStatsLoading, [gameType]: value }
    }
  }))
  .actions((self) => ({
    setFilter: (gameType: string, miniGameType: number) => {
      self.filter = { ...self.filter, [gameType]: miniGameType }
    },

    getMyCareerStats: flow(function* (screenId: string, gameType: string, userId: [], miniGameType = [], noToaster = false) {
      const payload = { gameType, userId: userId.join(), miniGameType: miniGameType.join() }
      try {
        self.setStatsLoading(gameType, true)
        const { msg } = yield Api.getMyCareerStats(payload)
        const { userData } = msg
        self.data[gameType] = userData || {}
        self.noStatisticFound = false
        self.setStatsLoading(gameType, false)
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
            Sentry.log(`Get my career stats: ${error}`)
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.getMyCareerStatsFailed'
            })
          }
        }
        self.setStatsLoading(gameType, false)
        return self.data
      }
    })
  }))
