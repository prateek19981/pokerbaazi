import { Ref } from 'react'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalPlayerActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  table: PokerTableView
  onRaisePress: () => void
}
