import { types } from 'mobx-state-tree'

import { PokerBreakModel } from './poker-break-store'
import { DepositLimitModel } from './deposit-limit-store'
import { TableLimitModel } from './table-limit-store'
import { BaaziCareStore } from './baazi-care-store'

export const ResponsibleGamingModel = types.model('ResponsibleGamingStore', {
  PokerBreakStore: types.optional(PokerBreakModel, {}),
  TableLimitStore: types.optional(TableLimitModel, {}),
  DepositLimitStore: types.optional(DepositLimitModel, {}),
  BaaziCareStore: types.optional(BaaziCareStore, {})
})
