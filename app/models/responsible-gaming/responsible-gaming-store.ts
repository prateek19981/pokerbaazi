import { types } from 'mobx-state-tree'

import { PokerBreakModel } from './poker-break-store'
import { DepositLimitModel } from './deposit-limit-store'
import { TableLimitModel } from './table-limit-store'

export const ResponsibleGamingModel = types.model('ResponsibleGamingStore', {
  PokerBreakStore: PokerBreakModel,
  TableLimitStore: TableLimitModel,
  DepositLimitStore: DepositLimitModel,
})
