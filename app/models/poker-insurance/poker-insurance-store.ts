import { flow, types } from 'mobx-state-tree'

import { SNACKBAR_STATUS } from '@constants'
import { Api, Sentry } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'

export const PokerInsuranceModel = types
  .model('PokerInsuranceStore')
  .extend(withRootStore)
  .volatile(() => ({
    coins: 0,
    percentLeft: 100,
    StepProgress: [],
    isLoading: false,
  }))
  .actions((self) => ({
    getPokerInsurance: flow(function* (screenId: string) {
      self.isLoading = true
      try {
        const data = yield Api.getPokerInsurance()
        self.isLoading = false
        self.coins = data.msg.coins
        self.percentLeft = data.msg.percentLeft
        self.StepProgress = data.msg.stepProgress
      } catch (error) {
        self.isLoading = false
        Sentry.log(`Poker insurance error: ${{ id: screenId, status: SNACKBAR_STATUS.ERROR }}`)
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getPokerInsuranceFailed' })
      }
    })
  }))
