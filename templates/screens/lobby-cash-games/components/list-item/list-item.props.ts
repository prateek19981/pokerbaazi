export interface LobbyCashGamesItemInterface {
  id?: number,
  gameId?: number,
  coinType?: number,
  bigBlind?: number,
  smallBlind?: number,
  playersCount?: number,
  minBuyIn?: number,
  gameVariant?: string,
}

export interface ListItemProps {
  onTap?: (item: object) => void
  item?: LobbyCashGamesItemInterface
  isLoading?: boolean
  index?: number
}
