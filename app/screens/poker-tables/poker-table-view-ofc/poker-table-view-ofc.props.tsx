import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'

export interface PokerTableViewOFCProps {
  tableIndex: number
  sharedComponents: SharedComponentsRef,
  hideAllModals: FunctionType
}
