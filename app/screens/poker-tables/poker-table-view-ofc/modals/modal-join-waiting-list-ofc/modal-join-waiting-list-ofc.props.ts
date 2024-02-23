import { Ref } from 'react'
import { PokerTableViewOFC } from '../../../../../models/poker-tables/poker-table-view-ofc'

export interface ModalJoinWaitingListOFCProps {
  ref?: Ref<ModalJoinWaitingListOFCRef>
  table: PokerTableViewOFC
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
}

export interface ModalJoinWaitingListOFCRef {
  show(details): Promise<void>
  hide(): Promise<void>
}
