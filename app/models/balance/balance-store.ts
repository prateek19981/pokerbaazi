import { Sentry } from '@services'
import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'

import * as ApiConstants from '../../services/account-api/network/api-constants'
import { SnackbarStatusEnum } from '../constants'
import { withRootStore } from '../../models/extensions/with-root-store'

const BalanceStore = types
  .model('BalanceStore', {
    totalCashBal: types.number,
    withdrawableBal: types.number,
    lockedBal: types.number,
    tdsCarnivalRewardPoint: types.number,
    tdsCarnivalEligiblePoint: types.number,
    tdsCarnivalRedeemedBonus: types.number,
    tdsPolicyCommissionBal: types.number,
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    /**
     * Update Balance store
     * @param data
     */
    const updateBalanceStore = (balances) => {
      self.totalCashBal = balances.totalCashBal
      self.withdrawableBal = balances.withdrawableBal
      self.lockedBal = balances.lockedBal
      self.tdsCarnivalRewardPoint = balances.tdsCarnivalRewardPoint
      self.tdsCarnivalEligiblePoint = balances.tdsCarnivalEligiblePoint
      self.tdsCarnivalRedeemedBonus = balances.tdsCarnivalRedeemedBonus
      self.tdsPolicyCommissionBal = balances.tdsPolicyCommissionBal
    }

    /**
     * Get Balance Data
     */
    const getBalanceDetails = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const storeData = yield Api.getBalances()
        self.isLoading = false
        if (storeData.kind === ApiConstants.API_OK) {
          updateBalanceStore(storeData.msg)
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getBalanceDetailFailed' })
        }
      } catch (error) {
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getBalanceDetailFailed' })
        Sentry.log(`Get balance detail failed: ${error}`)
        // console.log('account-api-invokes.getBalanceDetail.failed')
      }
    })

    return { getBalanceDetails }
  })

export default BalanceStore
