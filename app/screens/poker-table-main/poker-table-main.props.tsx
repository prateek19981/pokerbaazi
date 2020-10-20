export interface PokerTableMainProps {
  route?: {
    params?: {
      openTables?: [{
        id?: string
        roomId?: number
        serverId?: number
        tournamentId?: number
        gameType?: number
        lobbyId?: number
        gameVariant?: string
        serverUrl?: string
      }]
    }
  }
}
