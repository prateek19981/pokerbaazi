export interface PokerTableMainProps {
  route?: {
    params?: {
      openTableIds?: {
        id?: string
        roomId?: number
        serverId?: number
        tourneyId?: number
        gameType?: number
        lobbyId?: number
        serverUrl?: string
        isFromTourney?: false
      }[]
      blockerType?: any
    },
  }
}
