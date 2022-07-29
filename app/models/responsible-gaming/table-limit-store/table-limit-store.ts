import { flow, types } from 'mobx-state-tree'

import { Api } from '../../../services/account-api/network/api'
import { CashLimitModel } from './cash-limit-store'
import { OFCLimitModel } from './ofc-limit-store'
import { withRootStore } from '../../extensions/with-root-store'

export const TableLimitModel = types
  .model('TableLimitStore', {
    CashLimitStore: types.optional(CashLimitModel, {}),
    OfcLimitStore: types.optional(OFCLimitModel, {}),
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => ({
    getTableLimitData: flow(function* () {
      self.isLoading = true
      try {
        const response = yield Api.getTableLimitData()
        const { msg } = response
        const { cashTableLimit, ofcTableLimit } = msg
        self.CashLimitStore.updateCashLimitData(cashTableLimit)
        self.OfcLimitStore.updateOFCLimitData(ofcTableLimit)
        self.isLoading = false
      } catch (error) {
        self.isLoading = false
        self.rootStore.showApiError({ error, defaultError: 'getTableLimitDataFailed', sentryLogText: 'getTableLimitData' })
      }
    })
  }))
