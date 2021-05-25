import { flow, types } from 'mobx-state-tree'

import { Api } from '../../../services/account-api/network/api'
import { CashLimitStore } from './cash-limit-store'
import { OFCLimitStore } from './ofc-limit-store'
import { SnackbarStatusEnum, DialogStateEnum, typeOfDialogStatus } from '../../constants'
import { Sentry } from '@services'
import { withRootStore } from '../../extensions/with-root-store'

const TableLimitStore = types
  .model('TableLimitStore', {
    cashLimitStore: CashLimitStore,
    ofcLimitStore: OFCLimitStore,
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message })
    }

    const getTableLimitData = flow(function* (screenId: string) {
      self.isLoading = true
      try {
        const response = yield Api.getTableLimitData()
        const { msg } = response
        const { cashTableLimit, ofcTableLimit } = msg
        self.cashLimitStore.updateCashLimitData(cashTableLimit)
        self.ofcLimitStore.updateOFCLimitData(ofcTableLimit)
        self.isLoading = false
      } catch (error) {
        const snackbarData = { id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getTableLimitDataFailed' }
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
        self.isLoading = false
        Sentry.log(`Get table limit data error: ${{ error: snackbarData }}`)
        showDialog(screenId, DialogStateEnum.FAILURE)
      }
    })

    return {
      getTableLimitData,
      showDialog
    }
  })

export default TableLimitStore
