import { LobbyCashGamesItemInterface } from '../list-item/list-item.props'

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
