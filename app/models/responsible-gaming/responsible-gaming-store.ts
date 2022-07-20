import { types } from 'mobx-state-tree'

import { PokerBreakStore } from './poker-break-store'
import { DepositLimitStore } from './deposit-limit-store'
import { TableLimitModel } from './table-limit-store'

export const ResponsibleGamingModel = types.model('ResponsibleGamingStore', {
  PokerBreakStore: PokerBreakStore,
  TableLimitStore: TableLimitModel,
  DepositLimitStore: DepositLimitStore,
})

export type ResponsibleGamingStoreType = typeof ResponsibleGamingModel.Type;
