import { COIN_TYPE, GAME_LIST_TYPE } from '@constants'
import { ViewStyle } from 'react-native'

export interface HomeAllInOrFoldGamesItemInterface {
  coinTypeId: COIN_TYPE
  newGameEngine?: boolean
  lobbyId?: number
  gameType?:string
  roomName?: string
  isRit?: boolean
  id?: number,
  configId?: number
  listType?: string,
  gameId?: number,
  coinType?: COIN_TYPE,
  bigBlind?: number,
  smallBlind?: number,
  playersCount?: number,
  minBuyIn?: number,
  gameTitle? : string
  imageUrl?: string
  imageWidth?: number
  imageHeight?: number

  lbPrize?: number
  rit?: boolean
  turbo?: boolean
  rabbit?: boolean
  replayer?: boolean
  anonymous?: boolean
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
  containerStyle?: ViewStyle
}
