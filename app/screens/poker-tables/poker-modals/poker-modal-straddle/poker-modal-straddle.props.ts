import { Ref } from 'react'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalStraddleProps {
  ref?: Ref<{ show: any, hide: () => void }>
  table: PokerTableView
}
