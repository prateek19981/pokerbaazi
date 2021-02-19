import { PokerTableStakeDetails } from '../poker-table-main/poker-table-main-state.props'

export interface PokerModalMiniTourneyComponentProps {
  data
  stakeDetails: PokerTableStakeDetails[]
  onTablePress: (arg) => Promise<void>
  lazy: boolean
  getData: () => Promise<void>
  onHide: () => void
}
