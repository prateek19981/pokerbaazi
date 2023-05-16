import { ViewStyle } from 'react-native'
import { COIN_TYPE, GAME_LIST_TYPE } from '@constants'

export interface HomeCashGamesItemInterface {
  coinTypeId: COIN_TYPE
  newGameEngine?: boolean
  configId?: number
  lobbyId?: number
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
  gameType?:string
  lbPrize?: number
  rit?: boolean
  turbo?: boolean
  rabbit?: boolean
  replayer?: boolean
}

export interface ListItemProps {
  onPress?: (item: object) => void
  onLongPress?: (item: object) => void
  item?: HomeCashGamesItemInterface
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
  gameListType?: GAME_LIST_TYPE
  activeTableCount?: number
  isRecentlyPlayed?: boolean
  containerStyle?: ViewStyle
}
