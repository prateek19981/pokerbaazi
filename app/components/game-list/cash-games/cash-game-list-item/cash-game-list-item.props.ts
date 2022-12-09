import { GAME_LIST_TYPE } from '@constants'

export interface HomeCashGamesItemInterface {
  gameType: GAME_LIST_TYPE
  roomName?: string
  isRit?: boolean
  id?: number,
  listType?: string,
  gameId?: number,
  coinType?: number,
  bigBlind?: number,
  smallBlind?: number,
  playersCount?: number,
  minBuyIn?: number,
  gameTitle? : string
  imageUrl?: string
  imageWidth?: number
  imageHeight?: number
  isActiveLeaderBoard?: boolean
}

export interface ListItemProps {
  onPress?: (item: object) => void
  item?: HomeCashGamesItemInterface
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
  gameListType?: GAME_LIST_TYPE
  activeTableCount?: number
  onLongPress
}
