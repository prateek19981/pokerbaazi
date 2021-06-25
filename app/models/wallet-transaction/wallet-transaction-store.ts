import { flow, types } from 'mobx-state-tree'

import { WALLET_TRANSACTION_CONSTANTS } from '../../services/account-api/constants'
import { DialogStateEnum, SnackbarStatusEnum } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { get } from 'lodash'
import { WalletTransactionTabs } from './constant'
import { TransactionData, TransactionDataType } from '../wallet-transaction-old/wallet-transaction-data-store'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

const WalletTransactionModel = types
  .model('WalletTransactionModel', {
    selectedIndex: types.number,
    transactions: types.optional(types.array(TransactionData), []),
  }).extend(withRootStore)
  .views((self) => ({}))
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
    offset: {},
    limit: 10,
    totalPages: {},
  }))
  .actions((self) => {

    const showDialog = (screenId: string, status: DialogStateEnum, header?: string, message?: string) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message })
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
          amount: JSON.parse(amount),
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

    const fetchTransactions = flow(function* (screenId: string, selectedTab, offset = 0) {
      const type = selectedTab['transaction_type']
      const subType = selectedTab['transaction_sub_type']
      if (offset === 0) {
        self.offset[screenId] = offset
      } else {
        self.offset[screenId] = self.offset[screenId] + offset
      }
      self.limit = WALLET_TRANSACTION_CONSTANTS.DEFAULT_LIMIT
      self.isWalletTransactionLoading = true
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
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
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        self.isWalletTransactionLoading = false
        const newData = getTransformedData(get(data, ['list'], []))
        updateTransData(newData, type, subType, screenId)
        updateTotalPages(get(data, ['total_records'], 0), screenId)
      } catch (error) {
        toggleRevertStatus(false)
        self.isWalletTransactionLoading = false
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getWalletTransactionFailed',
        })
      }
    })

    // revert transaction account-api-invokes call
    const revertTransaction = flow(function* (screenId: string, transactionId: string, transactionType: string, otp: number, callback: Function) {
      toggleRevertStatus(true)
      const payload = {
        'txn_id': transactionId,
        'otp': otp,
        'type': 'cash',
      }
      self.rootStore.OtpStore.setOtpError(false)
      self.isRevertWalletTransactionLoading = true
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const result = yield Api.revertWalletTransaction(payload)
        callback && callback()
        yield fetchTransactions(screenId, WalletTransactionTabs.withdrawal)
        self.isRevertWalletTransactionLoading = false
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SnackbarStatusEnum.SUCCESS,
          error: 'accountApi.revertedSuccessfully',
        })
        // showDialog(screenId, DialogStateEnum.UPDATED)
        toggleRevertStatus(false)
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.revertWalletTransactionFailed',
        }
        toggleRevertStatus(false)
        if (error.code === 422006) {
          self.rootStore.OtpStore.setOtpError(true)
        } else if (error.code === 422124) {
          self.rootStore.OtpStore.setOtpError(true)
          snackbarData.error = 'accountApi.otpExpired'
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        } else if (error.code === 422123) {
          self.rootStore.OtpStore.setOtpError(true)
          snackbarData.error = 'accountApi.otpVerificationExceeded'
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        } else {
          Sentry.log(`Revert transaction error: ${error}`)
          self.isRevertWalletTransactionLoading = false
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    })

    return { fetchTransactions, revertTransaction, resetData }

  })

export default WalletTransactionModel
