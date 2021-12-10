import { HomeCashGamesItemInterface } from "../home-cash-games/components/game-list-item/game-list-item.props";
export interface CashGamesModalProps {
  route: {
    params: {
      item?: HomeCashGamesItemInterface
      gameType?: number
    }
  }
}
