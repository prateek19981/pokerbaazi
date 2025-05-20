interface TicketListProps {
  name?: string
  startDate?: string
  tournamentKey?: string
  buyIn?: string
  type?: string
  expireOn?: string
  used?: boolean
  ticketExpired?: boolean
  tickets?: Array<string>
  refundableAmount?: number
  isRefundable?: boolean
  consumedTotal?: string
}

export interface ListItemProps {
  item?: TicketListProps
  tabName?: string
  openRefundModal: FunctionType
  openConfirmRefundModal: FunctionType
}
