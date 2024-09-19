import { flow, types } from 'mobx-state-tree'

import { Api } from '@services'

import { CashLimitModel } from './cash-limit-store'
import { OFCLimitModel } from './ofc-limit-store'
import { withRootStore } from '../../extensions/with-root-store'

export const TableLimitModel = types
  .model('TableLimitStore', {
    CashLimitStore: types.optional(CashLimitModel, {}),
    OfcLimitStore: types.optional(OFCLimitModel, {})
  })
  .extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
    tableLimitChangesScreen: '',
    cooldownModalVisibleScreen: ''
  }))
  .actions((self) => ({
    setTableLimitChangesScreen: (tableLimitChangesScreen): void => {
      self.tableLimitChangesScreen = tableLimitChangesScreen
    },

    setCooldownModalVisibleScreen: (cooldownModalVisibleScreen): void => {
      self.cooldownModalVisibleScreen = cooldownModalVisibleScreen
    },

    getTableLimitData: flow(function *() {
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
        self.rootStore.onApiError({ error, defaultError: 'getTableLimitDataFailed', sentryLogText: 'getTableLimitData' })
      }
    }),
    getCashGameLimitData: flow(function *() {
      try {
        const response = yield Api.getResponsibleGamingData({ info_of: 'cash' })
        const { msg } = response
        const { cashTableLimits } = msg
        self.CashLimitStore.updateCashLimitData(cashTableLimits)
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getTableLimitDataFailed', sentryLogText: 'getTableLimitData' })
      }
    }),
    getOfcGameLimitData: flow(function *() {
      try {
        const response = yield Api.getResponsibleGamingData({ info_of: 'ofc' })
        const { msg } = response
        const { ofcTableLimits } = msg
        self.OfcLimitStore.updateOFCLimitData(ofcTableLimits)
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getTableLimitDataFailed', sentryLogText: 'getTableLimitData' })
      }
    })
  }))
