import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

export const FTDBonusModel = types
  .model('FTDBonusModel', {})
  .extend(withRootStore)
  .volatile(() => ({
    isLoading: true,
    bonusLedger: { totalRecords: 0, list: [] },
    ledgerItemsOffset: 0,
    ftdBonusDetails: {}
  }))
  .actions(self => ({
    getBonusOverview: flow(function *() {
      self.isLoading = true
      try {
        const response = yield Api.getFTDBonusOverview()
        self.ftdBonusDetails = response?.msg?.data
      }
      catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'somethingWentWrong',
          sentryLogText: 'getFTDBonusOverview'
        })
      }
      self.isLoading = false
    }),

    getBonusLedger: flow(function *(offset: number) {
      if (offset) {
        self.ledgerItemsOffset += offset
      } else {
        self.isLoading = true
        self.ledgerItemsOffset = 0
      }
      try {
        const response = yield Api.getFTDBonusLedger({ offset: self.ledgerItemsOffset, limit: 20 })
        const { list = [], totalRecords = 0 } : any = response?.msg?.data || { }
        if (offset) {
          self.bonusLedger = { list: [...self.bonusLedger.list, ...list], totalRecords }
        } else {
          self.bonusLedger = { list, totalRecords }
        }
      }
      catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'somethingWentWrong',
          sentryLogText: 'getFTDBonusLedger'
        })
      }
      self.isLoading = false
    }),

    clearFtdData: () => {
      self.isLoading =  true
      self.bonusLedger = { totalRecords: 0, list: [] }
      self.ledgerItemsOffset = 0
      self.ftdBonusDetails = {}
    }
  }))
