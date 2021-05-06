import { flow, types } from 'mobx-state-tree'
import { get } from 'lodash'

import { Api } from '../../../services/account-api/network/api'
import { TransactionData, TransactionDataType } from '../wallet-transaction-data-store'

import { WALLET_TRANSACTION_CONSTANTS } from '../../../services/account-api/constants'
import { SnackbarModel, SnackbarStatusEnum, DialogStateEnum, DialogModel } from '../../constants'
import { Sentry } from '@services'

const TransactionSubTypes = types
  .model('TransactionSubTypes', {
    apiKey: types.string,
    id: types.number,
    limit: types.number,
    offset: types.number,
    totalPages: types.number,
    transData: types.array(TransactionData),
    transKey: types.string,
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    isWalletTransactionLoading: false,
    isRevertWalletTransactionLoading: false,
    isRevertSuccessful: false,
  }))
  .actions((self) => {
    // resets the offset
    const resetOffset = () => {
      self.offset = WALLET_TRANSACTION_CONSTANTS.DEFAULT_OFFSET
    }

    const showDialog = (screenId: string, status: DialogStateEnum, header?: string, message?: string) => {
      self.dialogs.put({ id: screenId, status, header, message })
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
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
          deposit_code: depositCode
        } = item
        const formattedQuestion: TransactionDataType = {
          amount: JSON.parse(amount),
          balance: JSON.parse(balance),
          date,
          status,
          subType,
          transId,
          depositCode
        }
        dataList.push(formattedQuestion)
      })
      return dataList
    }

    const reset = () => {
      const data: any = []
      self.transData = data
    }

    const updateLimit = (limit: number) => {
      self.limit = limit
    }

    const updateOffset = (offset: number) => {
      self.offset = self.offset + offset
    }

    // make account-api-invokes call with different offset and limit
    const updateTransaData = (data) => {
      self.transData.push(...data.map((item) => TransactionData.create(item)))
    }

    const updateTotalPages = (totalPages) => {
      self.totalPages = totalPages
    }

    const fetchData = flow(function* (screenId: string, transactionType, offset) {
      const type = transactionType
      const subType = self.apiKey
      // console.log("fetchData apiKey: ", screenId, subType, transactionType)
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
        updateTransaData(newData)
        updateTotalPages(get(data, ['total_records'], 0))
      } catch (error) {
        const snackbarData = { id: screenId, status: SnackbarStatusEnum.DONE, error: 'accountApi.getWalletTransactionFailed' }
        self.isWalletTransactionLoading = false
        Sentry.log(`Fetch wallet transaction data error: ${JSON.stringify({ error: snackbarData })}`)
        self.snackbars.put(snackbarData)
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
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: 'Successfully reverted the transaction' })
        // showDialog(screenId, DialogStateEnum.UPDATED)
        toggleRevertStatus(true)
        // yield fetchData(screenId, transactionType, 0)
      } catch (error) {
        Sentry.log(`Revert transaction error occur: ${JSON.stringify({ error, id: screenId })}`)
        // console.log("OTPCorrectness", error.code)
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
        // showDialog(screenId, DialogStateEnum.FAILURE)
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { fetchData, revertTransaction, reset, resetOffset, clearRequests, removeRequest }
  })

export default TransactionSubTypes
