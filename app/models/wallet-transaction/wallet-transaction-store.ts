import { flow, types } from 'mobx-state-tree'

import { SNACKBAR_STATUS, WALLET_TRANSACTION_CONSTANTS, TransactionsConfig, TransactionType, TRANSACTIONS_FILTERS_DEFAULT_STATE, shouldFetchTransactionStatus, isTransactionSuccess, isTransactionFailed } from '@constants'
import { Api, ERROR_CODES } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'
import { DATE_FORMAT, formatDate } from '@utils'

const getTransformedData = (list = []) => {
  const pendingTransactions = []
  list.forEach((item) => {
    const status = item.status
    if (shouldFetchTransactionStatus({ status, date: item.date, feeRefundTime: item.feeRefundTime, txnType: item.txnType, withdrawType: item.withdrawType, feeDeducted: item.feeDeducted })) {
      pendingTransactions.push({
        transId: item.transId,
        status,
        date: item.date,
        feeRefundTime: item.feeRefundTime,
        txnType: item.txnType,
        withdrawType: item.withdrawType,
        feeDeducted: item.feeDeducted
      })
    }
  })
  return { dataList: list, pendingTransactions }
}

export const WalletTransactionModel = types
  .model('WalletTransaction')
  .extend(withRootStore)
  .volatile(() => ({
    isWalletTransactionLoading: true,
    isRevertWalletTransactionLoading: false,
    isRevertSuccessful: false,
    transactions: [],
    offset: {},
    totalPages: {},
    isTdsEnable: false,
    filterValues: TRANSACTIONS_FILTERS_DEFAULT_STATE,
    pendingTransactions: [],
    fetchDynamicTab: true,
    totalRecordDetails: null,
    apiError: false,
    latestApiCallTime: 0,
    isModalVisible: false
  }))
  .actions((self) => ({
    toggleRevertStatus: (status: boolean) => {
      self.isRevertSuccessful = status
    },

    updateTotalPages: (transactionType, totalPages) => {
      self.totalPages = { ...self.totalPages, [transactionType]: totalPages }
    },

    setIsModalVisible: (value: boolean) => {
      if (self.isModalVisible !== value) {
        self.isModalVisible = value
      }
    },

    updateTransactionData: (transactionType, transactionItems, pendingTransactions) => {
      if (self.offset[transactionType] === 0 || !self.transactions) {
        self.transactions = transactionItems
        if (transactionType === TransactionType.DEPOSIT || TransactionType.WITHDRAWALS) {
          self.pendingTransactions = pendingTransactions
        }
      } else {
        self.transactions = [...self.transactions, ...transactionItems]
        if (transactionType === TransactionType.DEPOSIT || TransactionType.WITHDRAWALS) {
          self.pendingTransactions = [...self.pendingTransactions, ...pendingTransactions]
        }
      }
    },

    resetFilters: () => {
      self.filterValues = TRANSACTIONS_FILTERS_DEFAULT_STATE
    },

    updateFilterValues: (filterValues) => {
      self.filterValues = filterValues
    },

    updateTotalRecordDetails: (value) => {
      self.totalRecordDetails = value
    },

    toggleFetchDynamicTab: (value) => {
      self.fetchDynamicTab = value
    },

    toggleTdsEnable: (value) => {
      self.isTdsEnable = value
    },

    clearTransactionsData: () => {
      self.isWalletTransactionLoading = true
      self.isRevertWalletTransactionLoading = false
      self.isRevertSuccessful = false
      self.transactions = []
      self.offset = {}
      self.totalPages = {}
      self.filterValues = TRANSACTIONS_FILTERS_DEFAULT_STATE
      self.pendingTransactions = []
      self.totalRecordDetails = null
      self.fetchDynamicTab = true
      self.apiError = false
    },
  }))
  .actions((self) => ({
    fetchTransactions: flow(function* (transactionType: string, offset = 0, resetTransactions = true) {
      const curTime = Date.now()
      self.latestApiCallTime = curTime

      const transactionConfig = TransactionsConfig[transactionType]

      if (offset) {
        self.offset[transactionType] = self.offset[transactionType] + offset
      } else {
        self.offset[transactionType] = offset
      }

      if (transactionType !== TransactionType.WITHDRAWALS) {
        self.toggleTdsEnable(false)
      }

      self.apiError = false

      const startOfLastThreeMonths = new Date()
      startOfLastThreeMonths.setMonth(startOfLastThreeMonths.getMonth() - 3)

      // console.log(formatDate(self.filterValues.fromDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss), formatDate(self.filterValues.toDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss))

      const filterValuesRequest = {
        order_column: self.filterValues.orderColumn,
        order_type: self.filterValues.orderType,
        from_date: self.filterValues.fromDate ? formatDate(self.filterValues.fromDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) : null,
        to_date: self.filterValues.toDate ? formatDate(self.filterValues.toDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) : null,
      }

      self.isWalletTransactionLoading = true
      const params = {
        offset: self.offset[transactionType],
        limit: WALLET_TRANSACTION_CONSTANTS.DEFAULT_LIMIT,
        type: self.isTdsEnable ? 'tds' : transactionConfig.requestType,
        // transaction_type: transactionConfig.requestType,
        // transaction_sub_type: transactionConfig.requestSubType,
        is_tab: self.fetchDynamicTab && 'yes',
        ...filterValuesRequest
      }

      try {
        const { msg } = yield Api.getWalletTransactionV2(params)
        if (curTime !== self.latestApiCallTime) {
          return
        }
        const data = msg
        self.isWalletTransactionLoading = false
        const { dataList, pendingTransactions } = getTransformedData(data?.list || [])
        const totalRecordDetails = data?.totalRecordDetails
        if (totalRecordDetails) {
          self.updateTotalRecordDetails(totalRecordDetails)
        }
        self.updateTransactionData(transactionType, dataList, pendingTransactions)
        self.updateTotalPages(transactionType, !dataList.length ? self.transactions.length : data?.totalRecords || 0)
        self.toggleFetchDynamicTab(false)
      } catch (error) {
        self.toggleRevertStatus(false)
        self.isWalletTransactionLoading = false
        self.apiError = true
        self.rootStore.onApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getWalletTransaction' })
      }
    }),
    fetchTransactionDetails: flow(function* (transactionType: string, txnId, subTypeKey, date, recordId) {
      const transactionConfig = TransactionsConfig[transactionType]

      const params = {
        type: transactionConfig.requestType,
        subtype: subTypeKey,
        id: txnId,
        date,
        record_id: recordId
      }

      try {
        const { msg } = yield Api.getWalletTransactionDetails(params)
        return { msg }
      } catch (error) {
        self.toggleRevertStatus(false)
        self.isWalletTransactionLoading = false
        self.rootStore.onApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getWalletTransaction' })
        return { error: true }
      }
    }),
    downloadFinancialStatement: flow(function* () {
      try {
        yield Api.getFinancialStatement()
        return true
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getWalletTransaction' })
        return false
      }
    }),

    downloadTransactionReport: flow(function* (fromDate: string, toDate: string, type: string) {

      const params = {
        from_date: formatDate(fromDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss),
        to_date: formatDate(toDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss),
        type
      }

      try {
        yield Api.getWalletTransactionDownloadReport(params)
        return true
      } catch (error) {
        self.toggleRevertStatus(false)
        self.isWalletTransactionLoading = false
        self.rootStore.onApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getWalletTransaction' })
        return false
      }
    }),

    getPendingTransactionsStatus: flow(function* (transactionType) {
      try {
        // const transactionIds = []
        const depositTransactionIds = []
        const withdrawTransactionIds = []
        // self.pendingTransactions.forEach(transaction => {
        //   if (shouldFetchTransactionStatus(transaction)) {
        //     transactionIds.push(transaction.transId)
        //   }
        // })
        self.pendingTransactions.forEach(transaction => {
          if (shouldFetchTransactionStatus(transaction)) {
            if (transaction.txnType === TransactionType.DEPOSIT) {
              depositTransactionIds.push(transaction.transId)
            } else {
              withdrawTransactionIds.push(transaction.transId)
            }
          }
        })
        if (depositTransactionIds?.length <= 0 && withdrawTransactionIds.length <= 0) return false

        const depositPayload = { txn_id: depositTransactionIds.join(','), type: 'deposit' }
        const withdrawPayload = { txn_id: withdrawTransactionIds.join(','), type: 'withdraw' }

        if (depositTransactionIds.length > 0) {
          const depositResult = yield Api.getPaymentStatus(depositPayload)
          const depositData = depositResult.msg
          for (const index in depositData) {
            const status = depositData[index]?.paymentStatus?.trim().toUpperCase().replaceAll(/[ -]/g, '_')
            if (isTransactionSuccess(status) || isTransactionFailed(status)) {
              return true
            }
          }
        }
        if (withdrawTransactionIds.length > 0) {
          const result = yield Api.getPaymentStatus(withdrawPayload)
          const data = result.msg
          for (const index in data) {
            const status = data[index]?.paymentStatus?.trim().toUpperCase().replaceAll(/[ -]/g, '_')
            if (isTransactionSuccess(status) || isTransactionFailed(status)) {
              return true
            }
          }
        }
        return false
      } catch (error) {
        // self.rootStore.onApiError({ error, defaultError: 'fetchPaymentStatusFailed', sentryLogText: 'getPaymentStatus' })
        return false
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
        yield self.fetchTransactions(transactionType, 0, false)
        self.isRevertWalletTransactionLoading = false
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'accountApi.revertedSuccessfully',
        })
        self.toggleRevertStatus(false)
        self.rootStore.CashierStore.getPendingDepositsStatus()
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
