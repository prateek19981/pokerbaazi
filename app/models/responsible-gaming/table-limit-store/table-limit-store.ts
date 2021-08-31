import { flow, types } from 'mobx-state-tree'

import { Api } from '../../../services/account-api/network/api'
import { CashLimitStore } from './cash-limit-store'
import { OFCLimitStore } from './ofc-limit-store'
import { SNACKBAR_STATUS, DIALOG_STATE } from '@constants'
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
        self.isLoading = false
        self.rootStore.showApiError({ error, defaultError: 'getTableLimitDataFailed', sentryLogText: 'getTableLimitData' })
      }
    })

    return { getTableLimitData }
  })

export default TableLimitStore
