export interface MainCashGamesItemInterface {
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
  onPress?: (item: object) => void
  item?: MainCashGamesItemInterface
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
}
