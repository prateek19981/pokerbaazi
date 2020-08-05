import { LobbyCashGamesItemInterface } from '../lobby-cash-games/components/list-item/list-item.props'

export interface CashGamesModalProps {
  route: {
    params: {
      item?: LobbyCashGamesItemInterface
      gameType?: number
    }
  }
}
