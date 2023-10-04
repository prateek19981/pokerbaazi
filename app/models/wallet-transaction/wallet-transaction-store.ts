import { flow, types } from 'mobx-state-tree'

import { SNACKBAR_STATUS, WALLET_TRANSACTION_CONSTANTS, TransactionsConfig } from '@constants'
import { Api, ERROR_CODES } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'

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
      creditedAmount: item.credited_amount > 0 ? item.credited_amount : 0,
      ticketSource: item.ticket_source || '',
      gatewayId: item.gateway_id,
      cashBack: item.cash_back || 0,
      coinsMade: item.coins_made || 0,
      lbWinnings: item.lb_winnings || 0,
      adjustedCashBack: item.adjusted_cash_back || 0,
      netCashBack: item.net_cash_back || 0,
      creditedAs: item.credited_as ? String(item.credited_as)?.toLowerCase() : '',
      feeType: item.fee_type || '',
      withdrawType: item.withdraw_type || '',
      isRefunded: Number(item.is_refunded) || 0,
      gatewayFees: item.gatewayFees || {},
      paymentMethod: item.paymentMethod || '',
      gstApplicableOnDeposit: item?.gstApplicableOnDeposit || false,
      amountToBeCredited: item?.amountToBeCredited || 0,
      gst: item?.gst || {},
      processingFeeRate: Number(item?.processing_fee_rate) || 0,
      processingFee: Number(item?.processing_fee) || 0,
      winningAmount: Number(item?.winning_amount) || 0,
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
  .actions((self) => ({
    toggleRevertStatus: (status: boolean) => {
      self.isRevertSuccessful = status
    },

    updateTotalPages: (transactionType, totalPages) => {
      self.totalPages = { ...self.totalPages, [transactionType]: totalPages }
    },

    updateTransactionData: (transactionType, transactionItems) => {
      if (self.offset[transactionType] === 0 || !self.transactions[transactionType]) {
        self.transactions[transactionType] = [...transactionItems]
      } else {
        self.transactions[transactionType] = [...self.transactions[transactionType], ...transactionItems]
      }
      self.transactions = { ...self.transactions }
    },

    clearTransactionsData: () => {
      self.isWalletTransactionLoading = true
      self.isRevertWalletTransactionLoading = false
      self.isRevertSuccessful = false
      self.transactions = {}
      self.offset = {}
      self.totalPages = {}
    },
  }))
  .actions((self) => ({
    fetchTransactions: flow(function* (transactionType: string, offset = 0) {
      const transactionConfig = TransactionsConfig[transactionType]

      if (offset) {
        self.offset[transactionType] = self.offset[transactionType] + offset
      } else {
        self.offset[transactionType] = offset
      }

      self.isWalletTransactionLoading = true
      const params = {
        offset: self.offset[transactionType],
        limit: WALLET_TRANSACTION_CONSTANTS.DEFAULT_LIMIT,
        transaction_type: transactionConfig.requestType,
        transaction_sub_type: transactionConfig.requestSubType,
      }

      try {
        const { msg } = yield Api.getWalletTransaction(params)
        const { data } = msg.response
        self.isWalletTransactionLoading = false
        self.updateTransactionData(transactionType, getTransformedData(data?.list || []))
        self.updateTotalPages(transactionType, data?.total_records || 0)
      } catch (error) {
        self.toggleRevertStatus(false)
        self.isWalletTransactionLoading = false
        self.rootStore.onApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getWalletTransaction' })
      }
    }),
  }))
  .actions((self) => ({
    revertTransaction: flow(function* (screenId: string, transactionType: string, transactionId: string, type: string, otp: number) {
      self.toggleRevertStatus(true)
      const payload = { txn_id: transactionId, type: type || 'cash' }

      self.rootStore.OtpStore.setOtpError(false)
      self.isRevertWalletTransactionLoading = true
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
      try {
        yield Api.revertWalletTransactionV2(payload)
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
        const dynamicValues = {}
        switch (error?.code) {
          case ([
            ERROR_CODES.OTP_INCORRECT,
            ERROR_CODES.OTP_EXPIRED,
            ERROR_CODES.OTP_LIMIT_EXCEED
          ].includes(error?.code)):{
            return self.rootStore.OtpStore.setOtpError(true)
          }
          case !([ERROR_CODES.OTP_INCORRECT,
            ERROR_CODES.OTP_EXPIRED,
            ERROR_CODES.OTP_LIMIT_EXCEED
          ].includes(error?.code)):{
            return self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
          }
          case !(ERROR_CODES.OTP_INCORRECT): {
            return self.rootStore.onApiError({ error, defaultError: 'revertWalletTransactionFailed', sentryLogText: 'revertWalletTransaction' })
          }
          default:
            return self.rootStore.onApiError({ error, dynamicValues, defaultError: 'revertWalletTransactionFailed', sentryLogText: 'revertWalletTransaction' })
        }
      }
    }),
  }))
