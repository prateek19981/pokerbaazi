import { flow, types } from 'mobx-state-tree'

import { Api } from '@services'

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

    getLockedAmountDetails: flow(function* () {
      self.isLockedAmountDetailsLoading = true
      const payload = [
        { key: 'limit', value: 10 },
        { key: 'offset', value: 0 }
      ]
      try {
        const data = yield Api.getLockedAmountV2(payload)
        const { msg = {} } = data
        self.totalCashBal = msg?.totalCashBal
        self.realCashBonus = msg?.realCashBonus
        self.lockedAmount = String(msg?.lockedAmount)
        self.withdrawableAmount = msg?.withdrawableAmount
        self.deposit = msg?.deposit

        self.isLockedAmountDetailsLoading = false
      } catch (error) {
        self.isLockedAmountDetailsLoading = false
        self.rootStore.onApiError({ error, defaultError: 'getLockedAmountDetailsFailed', sentryLogText: 'getLockedAmount' })
      }
    }),

    getWithDrawableBalance: flow(function* () {
      self.isWithdrawableBalanceLoading = true
      try {

        const isNewWithdrawApi = self.rootStore?.AppStaticConfigStore?.cashierConfig?.isNewWithdrawApi
        const data = yield isNewWithdrawApi ? Api.getWithDrawableBalanceV1() : Api.getWithDrawableBalanceV2()
        const { msg = {} } = data

        self.depositAmount = msg?.depositAmount
        self.winnings = msg?.winnings
        self.lockedAmount = String(msg?.lockedAmount)
        self.withdrawableBalance = msg?.withdrawableBalance
        self.withdrawableDeposit = msg?.deposit
        self.nonTaxableWithdrawalAmount = msg?.nonTaxableWithdrawalAmount

        self.isWithdrawableBalanceLoading = false
      } catch (error) {
        self.isWithdrawableBalanceLoading = false
        self.rootStore.onApiError({ error, defaultError: 'getWithDrawableBalanceFailed', sentryLogText: 'getWithDrawableBalance' })
      }
    }),
    updateWithdrawBalance: function(balances) {
      self.nonTaxableWithdrawalAmount = balances?.nonTaxableWithdrawalAmount
      self.winnings = balances?.win
    },
  }))

export type LockedAmountType = typeof LockedAmountModel.Type;
