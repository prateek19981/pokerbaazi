import { LobbyCashGamesItemInterface } from './../../models/lobby-cash-games-item'

export interface LobbyCashGamesListItemProps {
  onTap?: (item: object) => void
  item?: LobbyCashGamesItemInterface
  isLoading?: boolean
  index?: number
}
