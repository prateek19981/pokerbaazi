import { HomeCashGamesItemInterface } from '../home-cash-games/components/list-item/list-item.props'

export interface CashGamesModalProps {
  route: {
    params: {
      item?: HomeCashGamesItemInterface
      gameType?: number
    }
  }
}
