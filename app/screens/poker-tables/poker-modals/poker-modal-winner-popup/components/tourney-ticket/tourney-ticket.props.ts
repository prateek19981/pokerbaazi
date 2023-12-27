export interface TourneyTicketProps {
  ticket: {
    name: string
    date: string
    serverId: number
    serverUrl: string
    tournamentId: number
  }
  gameType: string | number
}
