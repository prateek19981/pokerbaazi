export interface HomeCashGamesItemInterface {
  id?: number,
  gameId?: number,
  coinType?: number,
  bigBlind?: number,
  smallBlind?: number,
  playersCount?: number,
  minBuyIn?: number,
}

export interface ListItemProps {
  onPress?: (item: object) => void
  item?: HomeCashGamesItemInterface
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
}
