import { Ref } from 'react'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalPlayerRaiseActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any, isRaiseActionVisible?: any }>
  table: PokerTableView
  onCloseModal: () => void
}
