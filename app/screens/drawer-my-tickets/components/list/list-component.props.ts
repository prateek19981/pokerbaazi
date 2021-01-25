interface TicketListProps {
  name?: string
  startDate?: string
  tournamentKey?: string,
  buyIn?: string
  type?: string
  expireOn?: string
  used?: boolean
  ticketExpired?: boolean
  tickets?: Array<string>
}

export interface ListComponentProps {
  ticketsData: Array<TicketListProps>
  fetchData?: Function
  tabName?: string
  totalRecords?: number
  loadMore?: boolean
  filterType?: string
}
