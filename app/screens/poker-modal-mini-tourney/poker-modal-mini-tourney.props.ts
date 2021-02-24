import { PokerTableStakeDetails } from '../poker-table-main/poker-table-main-state.props'

export interface PokerModalMiniTourneyProps { }

export interface PokerModalMiniTourneyComponentProps {
  data
  stakeDetails: PokerTableStakeDetails[]
  onTablePress: (arg) => Promise<void>
  renderContent: boolean
  getData: () => Promise<void>
  onHide: () => void
}
