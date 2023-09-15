import { HomeCashGamesItemInterface } from '../../components/game-list/cash-games/cash-game-list-item/cash-game-list-item.props'

export interface CashGamesModalProps {
  route: {
    params: {
      item?: HomeCashGamesItemInterface
      buyInModalRef?: any
      aofModalRef?: any
      gameType?: number
    }
  }
}
