import { types } from 'mobx-state-tree'

import { PokerBreakStore } from './poker-break-store'
import { TableLimitStore } from './table-limit-store'
import { DepositLimitStore } from './deposit-limit-store'

export const ResponsibleGamingModel = types.model('ResponsibleGamingStore', {
  pokerBreakStore: PokerBreakStore,
  tableLimitStore: TableLimitStore,
  depositLimitStore: DepositLimitStore,
})

export type ResponsibleGamingStoreType = typeof ResponsibleGamingModel.Type;
