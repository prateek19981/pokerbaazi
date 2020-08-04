import { LobbyCashGamesItemInterface } from '../list-item/list-item.props'

export interface CashGamesModalProps {
  route: {
    params: {
      item?: LobbyCashGamesItemInterface
      filters?: Array<string>
      itemTables
      list?: Array<LobbyCashGamesItemInterface>
      loading?: boolean
      connectionStatus
    }
  }
}
