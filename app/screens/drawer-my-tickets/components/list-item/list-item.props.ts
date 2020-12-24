export interface TicketListProps {
  tournamentDate: string
  tournamentExpiry: string
  tournamentName: string
  ticketValue: string
  ticketType: string
  ticketRemaining: string
  ticketDescription?: string
  ticketUsed: boolean
  ticketExpired: boolean
}

export interface ListItemProps {
  onPress?: (item: object) => void
  item?: TicketListProps
  isLoading?: boolean
  index?: number
}
