import { Sentry } from '@services'
import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'

const AmountDepositStore = types.model('AmountDepositStore', {
  amountBalance: types.string,
  amountWithdrawal: types.string,
  codeUsed: types.string,
  coinsEarned: types.string,
  date: types.string,
  depositAmount: types.string,
  id: types.number,
  lastDepositCoins: types.string,
  realBal: types.string,
  remainingCoinsEarned: types.string,
})

const WithdrawableDepositStore = types.model('WithdrawableDepositStore', {
  date: types.string,
  id: types.number,
  taxExemption: types.string,
  totalDeposits: types.string,
  totalEligibleAmountWithoutTax: types.string,
  totalTaxableWithdrawals: types.string,
  totalWithdrawals: types.string,
  transactionAmount: types.string,
  transactionType: types.string,
  withDrawableAmountWothoutTax: types.string,
})

const LockedAmountStore = types
  .model('LockedAmountStore', {
    totalCashBal: types.string,
    realCashBonus: types.string,
    lockedAmount: types.string,
    withdrawableAmount: types.string,
    deposit: types.array(AmountDepositStore),
    withdrawableDeposit: types.array(WithdrawableDepositStore),
    depositAmount: types.string,
    winnings: types.string,
    withdrawableBalance: types.string,
    nonTaxableWithdrawalAmount: types.maybeNull(types.string),
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isLockedAmountDetailsLoading: false,
    isWithdrawableBalanceLoading: false,
  }))
  .actions((self) => {
    const updateLockedAmountStore = (data) => {
      self.totalCashBal = data.totalCashBal
      self.realCashBonus = data.realCashBonus
      self.lockedAmount = String(data.lockedAmount)
      self.withdrawableAmount = data.withdrawableAmount
      self.deposit = data.deposit
    }

    const updateWithdrawableAmountStore = (data) => {
      self.depositAmount = data.depositAmount
      self.winnings = data.winnings
      self.lockedAmount = String(data.lockedAmount)
      self.withdrawableBalance = data.withdrawableBalance
      self.withdrawableDeposit = data.deposit
      self.nonTaxableWithdrawalAmount = data.nonTaxableWithdrawalAmount
    }

    const getLockedAmountDetails = flow(function* (screenId: string) {
      self.isLockedAmountDetailsLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      const payload = [
        { key: 'limit', value: 10 },
        { key: 'offset', value: 0 }
      ]
      try {
        const data = yield Api.getLockedAmount(payload)
        const { msg = {} } = data
        updateLockedAmountStore(msg)
        self.isLockedAmountDetailsLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getLockedAmountDetailsFailed',
        }
        Sentry.log(`Get locked amount details: ${JSON.stringify({ error: snackbarData })}`)
        self.isLockedAmountDetailsLoading = false
        self.snackbars.put(snackbarData)
        // console.log('account-api-invokes.getLockedAmountDetails.failed')
      }
    })

    const getWithDrawableBalance = flow(function* (screenId: string) {
      self.isWithdrawableBalanceLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const data = yield Api.getWithDrawableBalance()
        const { msg = {} } = data
        updateWithdrawableAmountStore(msg)
        self.isWithdrawableBalanceLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getWithDrawableBalanceFailed',
        }
        Sentry.log(`Get withdrawable balance: ${JSON.stringify({ error: snackbarData })}`)
        self.isWithdrawableBalanceLoading = false
        self.snackbars.put(snackbarData)
        // console.log('account-api-invokes.getWithDrawableBalance.failed')
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }
    return { getLockedAmountDetails, getWithDrawableBalance, clearRequests, removeRequest }
  })

export default LockedAmountStore
