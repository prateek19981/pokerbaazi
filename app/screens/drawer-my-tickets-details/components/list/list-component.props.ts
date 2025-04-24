interface ListItemProps {
  id: string
  source: string
  expireOn: string
  tournamentDate: string
  buyIn: string
  ticketRewards: string
  ticketId: string
}

export interface ListComponentProps {
  ticketsData: Array<ListItemProps>
  tournamentDate: string
  buyIn: string
  isRefundable: boolean
  refundableAmount: number
}
