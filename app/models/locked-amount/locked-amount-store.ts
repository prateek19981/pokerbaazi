import { flow, types } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { SNACKBAR_STATUS } from '@constants'

import { withRootStore } from '../../models/extensions/with-root-store'

export const LockedAmountModel = types
  .model('LockedAmountStore')
  .extend(withRootStore)
  .volatile(() => ({
    totalCashBal: '₹0',
    realCashBonus: '₹0',
    lockedAmount: '₹0',
    withdrawableAmount: '₹0',
    deposit: [],
    withdrawableDeposit: [],
    depositAmount: '₹0',
    winnings: '₹0',
    withdrawableBalance: '₹0',
    nonTaxableWithdrawalAmount: '',
    isLockedAmountDetailsLoading: false,
    isWithdrawableBalanceLoading: false,

  }))
  .actions((self) => ({

    getLockedAmountDetails: flow(function* (screenId: string) {
      self.isLockedAmountDetailsLoading = true
      const payload = [
        { key: 'limit', value: 10 },
        { key: 'offset', value: 0 }
      ]
      try {
        const data = yield Api.getLockedAmount(payload)
        const { msg = {} } = data
        self.totalCashBal = msg?.totalCashBal
        self.realCashBonus = msg?.realCashBonus
        self.lockedAmount = String(msg?.lockedAmount)
        self.withdrawableAmount = msg?.withdrawableAmount
        self.deposit = msg?.deposit

        self.isLockedAmountDetailsLoading = false
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getLockedAmountDetailsFailed',
        }
        Sentry.log(`Get locked amount details: ${{ error: snackbarData }}`)
        self.isLockedAmountDetailsLoading = false
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    getWithDrawableBalance: flow(function* (screenId: string) {
      self.isWithdrawableBalanceLoading = true
      try {
        const data = yield Api.getWithDrawableBalance()
        const { msg = {} } = data

        self.depositAmount = msg?.depositAmount
        self.winnings = msg?.winnings
        self.lockedAmount = String(msg?.lockedAmount)
        self.withdrawableBalance = msg?.withdrawableBalance
        self.withdrawableDeposit = msg?.deposit
        self.nonTaxableWithdrawalAmount = msg?.nonTaxableWithdrawalAmount

        self.isWithdrawableBalanceLoading = false
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getWithDrawableBalanceFailed',
        }
        Sentry.log(`Get withdrawable balance: ${{ error: snackbarData }}`)
        self.isWithdrawableBalanceLoading = false
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

  }))

export type LockedAmountType = typeof LockedAmountModel.Type;
