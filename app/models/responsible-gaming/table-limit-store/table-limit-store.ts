import { flow, types } from 'mobx-state-tree'

import { Api } from '../../../services/account-api/network/api'
import { CashLimitStore } from './cash-limit-store'
import { OFCLimitStore } from './ofc-limit-store'
import { SnackbarModel, SnackbarStatusEnum, DialogStateEnum, DialogModel, typeOfDialogStatus } from '../../constants'
import { Sentry } from '@services'

const TableLimitStore = types
  .model('TableLimitStore', {
    cashLimitStore: CashLimitStore,
    ofcLimitStore: OFCLimitStore,
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string) => {
      self.dialogs.put({ id: screenId, status, header, message })
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const getTableLimitData = flow(function* (screenId: string) {
      self.isLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const response = yield Api.getTableLimitData()
        const { msg } = response
        const { cashTableLimit, ofcTableLimit } = msg
        self.cashLimitStore.updateCashLimitData(cashTableLimit)
        self.ofcLimitStore.updateOFCLimitData(ofcTableLimit)
        self.isLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        const snackbarData = { id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getTableLimitDataFailed' }
        self.isLoading = false
        Sentry.log(`Get table limit data error: ${JSON.stringify({ error: snackbarData })}`)
        self.snackbars.put(snackbarData)
        console.warn(error)
        showDialog(screenId, DialogStateEnum.FAILURE)
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      getTableLimitData,
      showDialog,
      hideDialog,
      clearRequests,
      removeRequest,
    }
  })

export default TableLimitStore
