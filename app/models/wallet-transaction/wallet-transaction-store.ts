import { flow, types } from 'mobx-state-tree'

import { SNACKBAR_STATUS, WALLET_TRANSACTION_CONSTANTS, TransactionsConfig } from '@constants'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { ERROR_CODES } from '../../services/account-api/network/api-error-code'

const getTransformedData = (list = []) => {
  const dataList = []
  list.forEach((item) => {
    dataList.push({
      amount: item.amount ? JSON.parse(item.amount) : '',
      balance: item.balance ? JSON.parse(item.balance) : 0,
      date: item.date,
      status: item.status,
      subType: item.sub_type,
      transId: item.txn_id,
      depositCode: item.deposit_code,
      isFraud: item.is_fraud === 'true',
      transType: item.txn_type || '',
      tournament: item.tournament || '',
      feeDeducted: item.fee_deducted > 0 ? item.fee_deducted : 0,
      tdsDeducted: item.tds_deducted > 0 ? item.tds_deducted : 0,
      creditedAmount: item.credited_amount > 0 ? item.credited_amount : 0
    })
  })
  return dataList
}

export const WalletTransactionModel = types
  .model('WalletTransaction')
  .extend(withRootStore)
  .volatile(() => ({
    isWalletTransactionLoading: true,
    isRevertWalletTransactionLoading: false,
    isRevertSuccessful: false,
    transactions: {},
    offset: {},
    totalPages: {},
  }))
  .actions(self => ({

    toggleRevertStatus: (status: boolean) => {
      self.isRevertSuccessful = status
    },

    updateTotalPages: (transactionType, totalPages) => {
      self.totalPages[transactionType] = totalPages
    },

    // make account-api-invokes call with different offset and limit
    updateTransactionData: (transactionType, transactionItems) => {

      if (self.offset[transactionType] === 0 || !self.transactions[transactionType]) {
        self.transactions[transactionType] = transactionItems
      } else {
        self.transactions[transactionType] = [...self.transactions[transactionType], ...transactionItems]
      }

    },

    clearTransactionsData: () => {
      self.isWalletTransactionLoading = true
      self.isRevertWalletTransactionLoading = false
      self.isRevertSuccessful = false
      self.transactions = {}
      self.offset = {}
      self.totalPages = {}
    }
  }))
  .actions(self => ({

    fetchTransactions: flow(function* (transactionType: string, offset = 0) {

      const transactionConfig = TransactionsConfig[transactionType]

      if (offset) {
        self.offset[transactionType] = self.offset[transactionType] + offset
      } else {
        self.offset[transactionType] = offset
      }

      self.isWalletTransactionLoading = true
      const params = [
        { key: 'offset', value: self.offset[transactionType] },
        { key: 'limit', value: WALLET_TRANSACTION_CONSTANTS.DEFAULT_LIMIT },
        { key: 'transaction_type', value: transactionConfig.requestType },
        { key: 'transaction_sub_type', value: transactionConfig.requestSubType },
      ]
      try {
        const { msg } = yield Api.getWalletTransaction(params)
        const { data } = msg.response

        self.isWalletTransactionLoading = false
        self.updateTransactionData(transactionType, getTransformedData(data?.list || []))
        self.updateTotalPages(transactionType, data?.total_records || 0)

      } catch (error) {
        self.toggleRevertStatus(false)
        self.isWalletTransactionLoading = false
        self.rootStore.showApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getWalletTransaction' })
      }
    }),
  }))
  .actions(self => ({

    // revert transaction account-api-invokes call
    revertTransaction: flow(function* (screenId: string, transactionId: string, transactionType: string, otp: number) {
      self.toggleRevertStatus(true)
      const payload = {
        'txn_id': transactionId,
        'otp': otp,
        'type': transactionType || 'cash',
      }
      self.rootStore.OtpStore.setOtpError(false)
      self.isRevertWalletTransactionLoading = true
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
      try {
        yield Api.revertWalletTransaction(payload)
        self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
        yield self.fetchTransactions(transactionType)
        self.isRevertWalletTransactionLoading = false
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'accountApi.revertedSuccessfully',
        })
        self.toggleRevertStatus(false)
      } catch (error) {
        self.toggleRevertStatus(false)
        self.isRevertWalletTransactionLoading = false
        if ([ERROR_CODES.OTP_INCORRECT, ERROR_CODES.OTP_EXPIRED, ERROR_CODES.OTP_LIMIT_EXCEED].includes(error.code)) {
          self.rootStore.OtpStore.setOtpError(true)
        }
        if (error.code !== ERROR_CODES.OTP_INCORRECT) {
          self.rootStore.showApiError({ error, defaultError: 'revertWalletTransactionFailed', sentryLogText: 'revertWalletTransaction' })
        }
      }
    })
  }))

export type WalletTransactionStoreType = typeof WalletTransactionModel.Type;
