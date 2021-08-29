import { types, flow } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { SNACKBAR_STATUS } from '@constants'

import * as ApiConstants from '../../services/account-api/network/api-constants'
import { withRootStore } from '../../models/extensions/with-root-store'

export const BalanceModel = types
  .model('BalanceStore')
  .extend(withRootStore)
  .volatile(() => ({
    totalCashBal: 0,
    withdrawableBal: 0,
    lockedBal: 0,
    tdsCarnivalRewardPoint: 0,
    tdsCarnivalEligiblePoint: 0,
    tdsCarnivalRedeemedBonus: 0,
    tdsPolicyCommissionBal: 0,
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
        const storeData = yield Api.getBalances()
        self.isLoading = false
        if (storeData.kind === ApiConstants.API_OK) {
          updateBalanceStore(storeData.msg)
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getBalanceDetailFailed' })
        }
      } catch (error) {
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getBalanceDetailFailed' })
        Sentry.log(`Get balance detail failed: ${error}`)
      }
    })

    return { getBalanceDetails }
  })

export type BalanceStoreType = typeof BalanceModel.Type;
