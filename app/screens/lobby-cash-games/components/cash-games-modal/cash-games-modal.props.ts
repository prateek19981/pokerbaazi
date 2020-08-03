import { LobbyCashGamesItemInterface } from '../lobby-cash-games-list-item/lobby-cash-games-list-item.props'

export interface CashGamesModalProps {
  onClose?: () => void
  item?: LobbyCashGamesItemInterface
  visible?: boolean
  filters?: Array<string>
  itemTables
  list?: Array<LobbyCashGamesItemInterface>
  loading?: boolean
  connectionStatus
}
