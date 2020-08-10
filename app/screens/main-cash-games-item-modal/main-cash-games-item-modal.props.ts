import { MainCashGamesItemInterface } from '../main-cash-games/components/list-item/list-item.props'

export interface CashGamesModalProps {
  route: {
    params: {
      item?: MainCashGamesItemInterface
      gameType?: number
    }
  }
}
