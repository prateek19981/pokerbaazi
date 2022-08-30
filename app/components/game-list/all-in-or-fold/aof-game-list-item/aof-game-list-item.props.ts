import { GAME_LIST_TYPE } from '@constants'

export interface HomeAllInOrFoldGamesItemInterface {
  roomName?: string
  isRit?: boolean
  id?: number,
  configId?: number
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
}

export interface AofListItemProps {
  onPress?: (item: object) => void
  onLongPress?:(item: object) => void
  item?: HomeAllInOrFoldGamesItemInterface
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
  gameListType?: GAME_LIST_TYPE
  activeTableCount?: number
}
