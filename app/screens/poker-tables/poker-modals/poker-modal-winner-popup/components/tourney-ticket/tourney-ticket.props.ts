export interface TourneyTicketProps {
  ticket: {
    name: string
    date: string
    serverId?: number
    serverUrl: string
    tournamentId: number
    isNGE?: boolean
    lobbyName?: string
  }
  gameType: string | number
}
