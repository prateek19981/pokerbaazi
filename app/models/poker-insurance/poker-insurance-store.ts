import { flow, types } from 'mobx-state-tree'

import { StepProgress } from './step-progress'

import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum } from '../constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

const PokerInsuranceStore = types
  .model('PokerInsuranceStore', {
    coins: types.number,
    percentLeft: types.number,
    StepProgress: types.array(StepProgress),
  })
  .extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    const updatePokerInsurance = (pokerInsuranceData) => {
      self.coins = pokerInsuranceData.coins
      self.percentLeft = pokerInsuranceData.percentLeft
      self.StepProgress = pokerInsuranceData.stepProgress
    }

    const getPokerInsurance = flow(function* (screenId: string) {
      self.isLoading = true
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const data = yield Api.getPokerInsurance()
        self.isLoading = false
        updatePokerInsurance(data.msg)
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        self.isLoading = false
        Sentry.log(`Poker insurance error: ${{ id: screenId, status: SnackbarStatusEnum.ERROR }}`)
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getPokerInsuranceFailed' })
        // console.log('account-api-invokes.getPokerInsurance.failed')
      }
    })

    return { getPokerInsurance }
  })

export default PokerInsuranceStore
