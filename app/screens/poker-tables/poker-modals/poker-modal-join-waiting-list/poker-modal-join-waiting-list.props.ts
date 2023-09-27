import { Ref } from 'react'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalJoinWaitingListProps {
  ref?: Ref<{ show: any, hide: any }>
  buyInRef?: any
  table: PokerTableView
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
  handleJoinSimilarTable?: FunctionType
}
