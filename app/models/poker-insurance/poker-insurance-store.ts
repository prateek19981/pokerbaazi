import { flow, types } from 'mobx-state-tree'

import { StepProgress } from './step-progress'

import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
import { Sentry } from '@services'
const PokerInsuranceStore = types
  .model('PokerInsuranceStore', {
    coins: types.number,
    percentLeft: types.number,
    StepProgress: types.array(StepProgress),
    snackbars: types.map(SnackbarModel),
  })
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
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const data = yield Api.getPokerInsurance()
        self.isLoading = false
        updatePokerInsurance(data.msg)
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        self.isLoading = false
        Sentry.log(`Poker insurance error: ${JSON.stringify({ id: screenId, status: SnackbarStatusEnum.ERROR })}`)
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getPokerInsuranceFailed' })
        // console.log('account-api-invokes.getPokerInsurance.failed')
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { getPokerInsurance, clearRequests, removeRequest }
  })

export default PokerInsuranceStore
