import { flow, types } from 'mobx-state-tree'

import { WALLET_TRANSACTION_CONSTANTS } from '../../services/account-api/constants'
import { DialogModel, DialogStateEnum, SnackbarModel, SnackbarStatusEnum } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { get } from 'lodash'
import { WalletTransactionTabs } from './constant'
import { TransactionData, TransactionDataType } from '../wallet-transaction-old/wallet-transaction-data-store'

const WalletTransactionModel = types
  .model('WalletTransactionModel', {
    selectedIndex: types.number,
    transactions: types.optional(types.array(TransactionData), []),
    offset: types.number,
    limit: types.number,
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
    totalPages: types.number,
  })
  .views((self) => ({}))
  .volatile(() => ({
    isWalletTransactionLoading: false,
    isRevertWalletTransactionLoading: false,
    isRevertSuccessful: false,
  }))
  .actions((self) => {

    const showDialog = (screenId: string, status: DialogStateEnum, header?: string, message?: string) => {
      self.dialogs.put({ id: screenId, status, header, message })
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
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
        } = item
        const formattedQuestion: TransactionDataType = {
          amount: JSON.parse(amount),
          balance: JSON.parse(balance),
          date,
          status,
          subType,
          transId,
          depositCode,
        }
        dataList.push(formattedQuestion)
      })
      return dataList
    }

    // make account-api-invokes call with different offset and limit
    const updateTransData = (data) => {
      const updatedTrans = data.map((item) => TransactionData.create(item))
      if (self.offset === 0) {
        self.transactions = updatedTrans
      } else {
        self.transactions.push(...updatedTrans)
      }
      // console.log("updated data: ", self.transactions)
    }

    const updateTotalPages = (totalPages) => {
      self.totalPages = totalPages
    }
    const resetData = () => {
      self.isWalletTransactionLoading = true
      self.offset = 0
      updateTransData([])
    }

    const fetchTransactions = flow(function* (screenId: string, selectedTab, offset = 0) {
      const type = selectedTab['transaction_type']
      const subType = selectedTab['transaction_sub_type']
      // console.log('fetchData apiKey: ', screenId, subType, type)
      self.offset = self.offset + offset
      self.limit = WALLET_TRANSACTION_CONSTANTS.DEFAULT_LIMIT
      self.isWalletTransactionLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      const params = [
        { key: 'offset', value: self.offset },
        { key: 'limit', value: self.limit },
        { key: 'transaction_type', value: type },
        { key: 'transaction_sub_type', value: subType },
      ]
      try {
        const { msg } = yield Api.getWalletTransaction(params)
        const { response } = msg
        const { data } = response
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        self.isWalletTransactionLoading = false
        const newData = getTransformedData(get(data, ['list'], []))
        updateTransData(newData)
        updateTotalPages(get(data, ['total_records'], 0))
      } catch (error) {
        self.isWalletTransactionLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getWalletTransactionFailed',
        })
        // console.log('account-api-invokes.getWalletTransaction.failed')
      }
    })

    // revert transaction account-api-invokes call
    const revertTransaction = flow(function* (screenId: string, transactionId: string, transactionType: string, otp: number) {
      toggleRevertStatus(false)
      const payload = {
        'txn_id': transactionId,
        'otp': otp,
        'type': 'cash',
      }
      self.isRevertWalletTransactionLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const result = yield Api.revertWalletTransaction(payload)
        self.isRevertWalletTransactionLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: 'accountApi.revertedSuccessfully' })
        // showDialog(screenId, DialogStateEnum.UPDATED)
        toggleRevertStatus(true)
      } catch (error) {
        if (error.code === 422006) {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.otpNotVerified',
          })
        } else {
          self.isRevertWalletTransactionLoading = false
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.revertWalletTransactionFailed',
          })
        }
      }
    })

    return { fetchTransactions, revertTransaction, resetData, removeRequest }

  })

export default WalletTransactionModel
