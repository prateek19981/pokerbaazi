import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'

export interface PokerTableViewProps {
  roomId: number|string
  sharedComponents: SharedComponentsRef,
  handleJoinSimilarTable: FunctionType
  hideAllModals: FunctionType
}
