import { MainCashGamesItemInterface } from '../home-cash-games/components/list-item/list-item.props'

export interface CashGamesModalProps {
  route: {
    params: {
      item?: MainCashGamesItemInterface
      gameType?: number
    }
  }
}
