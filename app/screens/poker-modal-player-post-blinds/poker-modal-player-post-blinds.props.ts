import { Ref } from 'react'
import { PokerTableView } from '../../models/poker-tables/poker-table-view'

export interface PokerModalPlayerPostBlindsProps {
  ref?: Ref<{ show: any, hide: any }>
  table: PokerTableView
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
  tableIndex: number
}
