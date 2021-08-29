import { flow, types } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { SNACKBAR_STATUS } from '@constants'

import { withRootStore } from '../../models/extensions/with-root-store'

export const DashboardModel = types
  .model('DashboardStore')
  .extend(withRootStore)
  .volatile(() => ({
    profile: {
      profileCompletion: 0,
      userName: ''
    },
    balance: {
      currentBalance: 0
    },
    summary: {
      coinsLeft: 0,
      currentCoinProgress: 0,
      currentCoins: 0,
      currentLevel: 0,
      currentPoints: 0,
      currentPointsProgress: 0,
      currentVipLevel: '',
      nextVipLevel: '',
      pointsLeft: 0,
    },
    responsibleGaming: [],
    ticketsAndOffers: [],
    isLoading: false,
  }))
  .actions((self) => ({
    getDashboardData: flow(function* (screenId: string) {
      self.isLoading = true
      try {
        const data = yield Api.getDashboardData()
        const { msg = {} } = data
        self.isLoading = false
        self.profile = msg.profile
        self.balance = msg.balance
        self.summary = msg.summary
        self.responsibleGaming = msg.responsibleGaming
      } catch (error) {
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getDashboardDataFailed' })
        Sentry.log(`Get dashboard data failed: ${error}`)
      }
    })
  }))

export type DashboardStoreType = typeof DashboardModel.Type;
