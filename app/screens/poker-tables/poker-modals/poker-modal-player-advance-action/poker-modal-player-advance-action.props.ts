import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { Ref } from 'react'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalPlayerAdvanceActionProps {
  ref: Ref<{ show: (arg1) => void, hide: () => void }>
  table: PokerTableView | PokerTableViewNew
  onCloseModal: () => void
}
