import { Sentry } from '@services'
import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum } from '../constants'
import { withRootStore } from '../../models/extensions/with-root-store'

const Profile = types.model('Profile', {
  profileCompletion: types.number,
  userName: types.string,
})
const Balance = types.model('Balance', {
  currentBalance: types.number,
})

const Summary = types.model('Summary', {
  coinsLeft: types.number,
  currentCoinProgress: types.number,
  currentCoins: types.number,
  currentLevel: types.number,
  currentPoints: types.number,
  currentPointsProgress: types.number,
  currentVipLevel: types.string,
  nextVipLevel: types.string,
  pointsLeft: types.number,
})

const ResponsibleGamingSummary = types.model('ResponsibleGamingSummary', {
  amount: types.string,
  progressValue: types.number,
  title: types.string,
  transactionRemaining: types.string,
})

const TicketsAndOffersSummary = types.model('TicketsAndOffersSummary', {
  id: types.number,
  text: types.string,
})

const DashboardStore = types
  .model('DashboardStore', {
    profile: Profile,
    balance: Balance,
    summary: Summary,
    responsibleGaming: types.array(ResponsibleGamingSummary),
    ticketsAndOffers: types.array(TicketsAndOffersSummary),
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {

    const updateDashboardData = (dashboardStoreData) => {
      self.profile = dashboardStoreData.profile
      self.balance = dashboardStoreData.balance
      self.summary = dashboardStoreData.summary
      self.responsibleGaming = dashboardStoreData.responsibleGaming
    }

    const getDashboardData = flow(function* (screenId: string) {
      self.isLoading = true
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const data = yield Api.getDashboardData()
        const { msg = {} } = data
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        updateDashboardData(msg)
      } catch (error) {
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getDashboardDataFailed' })
        Sentry.log(`Get dashboard data failed: ${error}`)
        // console.log('account-api-invokes.getDashboardData.failed')
      }
    })

    return { getDashboardData }
  })

export default DashboardStore
export type ResponsibleGamingType = typeof ResponsibleGamingSummary.Type;
export type TicketsAndOffersSummaryType = typeof TicketsAndOffersSummary.Type;
export type SummaryType = typeof Summary.Type;
