import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'

export interface PokerTableViewProps {
  sharedComponents: SharedComponentsRef,
  roomId: number|string
}
