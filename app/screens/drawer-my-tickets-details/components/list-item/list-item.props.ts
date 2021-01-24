export interface ListItemProps {
  id: string,
  source: string,
  expireOn: string,
  tournamentDate: string,
  buyIn: string,
  ticketRewards: string
}

export interface ListItemComponentProps {
  item: ListItemProps,
  tournamentDate: string,
  buyIn: string
}
