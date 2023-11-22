export interface GameTableListItemProps {
  onPress: (item: object) => void
  isOpenTable?: boolean
  isTurbo?: boolean
  maxPlayersCount: number
  averageStackValue: number
  runItTwice?: boolean
  isAnonymous?: boolean
  minBuyIn: number
  currentPlayersCount: number
  tableId?: number
}
