import { Ref } from 'react'
import { PokerTableView } from '../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../models/poker-tables/poker-table-view-new'

export interface PokerModalPlayerActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  table: PokerTableView | PokerTableViewNew
  onRaisePress: () => void
}
