export type OpenTableType = {
  id: string | number
  serverId: number
  gameType: string
  serverUrl: string
  roomId: number | string
  tourneyId: number
  numberOfSeats: number
  lobbyId: number
  gameId: number
  gameTitle: string
  isSitOutDummyTable?: boolean
  isDummy?: boolean
  startingPlayerChips?: number
}
