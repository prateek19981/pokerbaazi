import { PokerTableView } from '../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'

export interface PokerTableViewProps {
  tableIndex: number
  sharedComponents: SharedComponentsRef,
  setBuyInModalRef: (ref, roomId) => void
}
