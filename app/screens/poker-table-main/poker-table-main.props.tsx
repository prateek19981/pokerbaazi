export interface PokerTableMainProps {
  route?: {
    params?: {
      roomId?: number
      serverId?: number
      tournamentId?: number
      gameType?: number
      lobbyId?: number
      gameVariant?: string
      serverURL?: string
    }
  }
}

export interface TabsProps {
  state?: any
  navigation?: any
  position?: any
  handleOpenTable?: (route: any) => void
  handleJoinSimilarTable?: () => void
  onActiveScreenChange?: (activeScreens: number[]) => void
  gameVariant?: string
}
