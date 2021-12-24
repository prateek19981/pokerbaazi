import { flow, types } from 'mobx-state-tree'
import { get } from 'lodash'

import { SNACKBAR_STATUS } from '@constants'

import { WALLET_TRANSACTION_CONSTANTS } from '../../services/account-api/constants'
import { Api } from '../../services/account-api/network/api'
import { WalletTransactionTabs } from './constant'
import { TransactionDataType } from '../wallet-transaction-old/wallet-transaction-data-store'
import { withRootStore } from '../../models/extensions/with-root-store'

export const TransactionData = types.model('TransactionData', {
  amount: types.number,
  balance: types.number,
  date: types.string,
  status: types.string,
  subType: types.string,
  transId: types.string,
  depositCode: types.maybeNull(types.string)
})

export const WalletTransactionModel = types
  .model('WalletTransaction', {
    selectedIndex: types.number,
    transactions: types.optional(types.array(TransactionData), []),
  }).extend(withRootStore)
  .volatile(() => ({
    isWalletTransactionLoading: true,
    isRevertWalletTransactionLoading: false,
    isRevertSuccessful: false,
    depositTransactions: [],
    withdrawalTransactions: [],
    rewardTransactions: [],
    commissionsTransactions: [],
    tdsTransactions: [],
    bonusTransactions: [],
    fantasyCricketTransactions: [],
    offset: {},
    limit: 10,
    totalPages: {},
    showCashierRAFPopup: true,
  }))
  .actions((self) => {

    const toggleShowCashierRAFPopUp = (status: boolean) =>{
      self.showCashierRAFPopup = status
    }

    const toggleRevertStatus = (status: boolean) => {
      self.isRevertSuccessful = status
    }
    // formats the account-api-invokes response
    const getTransformedData = (list = []) => {
      const dataList: Array<TransactionDataType> = []
      list.forEach((item) => {
        const {
          amount = '',
          balance = '',
          date = '',
          status = '',
          sub_type: subType,
          txn_id: transId,
          deposit_code: depositCode,
          is_fraud: isFraud
        } = item
        const formattedQuestion: TransactionDataType = {
          amount: amount ? JSON.parse(amount) : '',
          balance: balance ? JSON.parse(balance) : 0,
          date,
          status,
          subType,
          transId,
          depositCode,
          isFraud: isFraud === "true"
        }
        dataList.push(formattedQuestion)
      })
      return dataList
    }

    // make account-api-invokes call with different offset and limit
    const updateTransData = (data, type, subType, screenId) => {
      const updatedTrans = data.map((item) => TransactionData.create(item))
      if (type === 'real' && subType === 'purchase') {
        if (self.offset[screenId] === 0) {
          self.depositTransactions = updatedTrans
        } else {
          self.depositTransactions.push(...updatedTrans)
        }
      } else if (type === 'real' && subType === 'withdrawals') {
        if (self.offset[screenId] === 0) {
          self.withdrawalTransactions = updatedTrans
        } else {
          self.withdrawalTransactions.push(...updatedTrans)
        }
      } else if (type === 'reward' && subType === 'all') {
        if (self.offset[screenId] === 0) {
          self.rewardTransactions = updatedTrans
        } else {
          self.rewardTransactions.push(...updatedTrans)
        }
      } else if (type === 'commission' && subType === 'all') {
        if (self.offset[screenId] === 0) {
          self.commissionsTransactions = updatedTrans
        } else {
          self.commissionsTransactions.push(...updatedTrans)
        }
      } else if (type === 'tds') {
        if (self.offset[screenId] === 0) {
          self.tdsTransactions = updatedTrans
        } else {
          self.tdsTransactions.push(...updatedTrans)
        }
      } else if (type === 'bonus') {
        if (self.offset[screenId] === 0) {
          self.bonusTransactions = updatedTrans
        } else {
          self.bonusTransactions.push(...updatedTrans)
        }
      } else if (type === 'fantasy') {
        if (self.offset[screenId] === 0) {
          self.fantasyCricketTransactions = updatedTrans
        } else {
          self.fantasyCricketTransactions.push(...updatedTrans)
        }
      }
    }

    const updateTotalPages = (totalPages, screenId) => {
      self.totalPages[screenId] = totalPages
    }

    const resetData = (selectedTab, screenId) => {
      const type = selectedTab['transaction_type']
      const subType = selectedTab['transaction_sub_type']
      // self.isWalletTransactionLoading = true
      updateTransData([], type, subType, screenId)
    }

    const fetchTransactions = flow(function* (screenId: string, selectedTab: any, offset = 0) {
      const type = selectedTab['transaction_type']
      const subType = selectedTab['transaction_sub_type']
      if (offset === 0) {
        self.offset[screenId] = offset
      } else {
        self.offset[screenId] = self.offset[screenId] + offset
      }
      self.limit = WALLET_TRANSACTION_CONSTANTS.DEFAULT_LIMIT
      self.isWalletTransactionLoading = true
      const params = [
        { key: 'offset', value: self.offset[screenId] },
        { key: 'limit', value: self.limit },
        { key: 'transaction_type', value: type },
        { key: 'transaction_sub_type', value: subType },
      ]
      try {
        const { msg } = yield Api.getWalletTransaction(params)
        const { response } = msg
        const { data } = response
        self.isWalletTransactionLoading = false
        const newData = getTransformedData(get(data, ['list'], []))
        updateTransData(newData, type, subType, screenId)
        updateTotalPages(get(data, ['total_records'], 0), screenId)
      } catch (error) {
        toggleRevertStatus(false)
        self.isWalletTransactionLoading = false
        self.rootStore.showApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getWalletTransaction' })
      }
    })

    // revert transaction account-api-invokes call
    const revertTransaction = flow(function* (screenId: string, transactionId: string, transactionType: string, otp: number, callback: FunctionType) {
      toggleRevertStatus(true)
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
        callback && callback()
        const tab = transactionType === 'commission' ? WalletTransactionTabs.commission : WalletTransactionTabs.withdrawal
        yield fetchTransactions(screenId, tab)
        self.isRevertWalletTransactionLoading = false
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'accountApi.revertedSuccessfully',
        })
        toggleRevertStatus(false)
      } catch (error) {
        toggleRevertStatus(false)
        self.isRevertWalletTransactionLoading = false
        if ([422006, 422124, 422123].includes(error.code)) {
          self.rootStore.OtpStore.setOtpError(true)
        }
        if (error.code !== 422006) {
          self.rootStore.showApiError({ error, defaultError: 'revertWalletTransactionFailed', sentryLogText: 'revertWalletTransaction' })
        }
      }
    })

    return { fetchTransactions, revertTransaction, resetData, toggleShowCashierRAFPopUp }

  })

export type WalletTransactionStoreType = typeof WalletTransactionModel.Type;
