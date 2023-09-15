import { Ref } from 'react'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalPlayerActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  table: PokerTableView | PokerTableViewNew
  onRaisePress: () => void
  sharedComponents: SharedComponentsRef
}
