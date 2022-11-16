import { Ref } from 'react'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalPlayerActionTutorialProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  table: PokerTableView | PokerTableViewNew
  onRaisePress: () => void
}
