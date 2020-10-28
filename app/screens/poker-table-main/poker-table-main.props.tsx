export interface PokerTableMainProps {
  route?: {
    params?: {
      openTableIds?: {
        id?: string
        roomId?: number
        serverId?: number
        tournamentId?: number
        gameType?: number
        lobbyId?: number
        gameVariant?: string
        serverUrl?: string
        isFromTourney?: false
      }[]
    }
  }
}
