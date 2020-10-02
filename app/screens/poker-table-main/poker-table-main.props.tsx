export interface PokerTableMainProps {
  route?: {
    params?: {
      roomId?: number
      serverId?: number
      tournamentId?: number
      gameType?: number
      lobbyId?: number
      gameVariant?: string
      serverUrl?: string
    }
  }
}
