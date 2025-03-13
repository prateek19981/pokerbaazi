export type OpenTableType = {
  tableId?: string | number
  id: string | number
  serverId?: number
  serverAddress?: string
  uniquePlayerId?: number
  isZoom?: boolean
  coinTypeId?: number
  newGameEngine?: boolean
  gameType?: string
  serverUrl?: string
  roomId: number | string
  tourneyId?: number
  numberOfSeats: number
  lobbyId: number
  gameId: number
  gameTitle?: string
  isSitOutDummyTable?: boolean
  isDummy?: boolean
  startingPlayerChips?: number
}
