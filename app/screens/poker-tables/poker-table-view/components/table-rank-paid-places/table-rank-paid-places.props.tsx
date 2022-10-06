import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

export interface TableRankAndPaidPlacesProps {
  table:PokerTableView
}

export interface TableRankAndPaidPlacesRef {
  showLeaderboardData: (data: ObjectType) => void
}
