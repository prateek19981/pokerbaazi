import { StatsData } from '../../poker-modal-user-info.props'

export interface StatsRowProps {
  onInfoIconPress: FunctionType
  statsData: StatsData
}

export const StatsInfo = [
  { title: 'VPIP', key: 'vpip', hasSeparator: true },
  { title: 'PFR', key: 'pfr', hasSeparator: true },
  { title: '3-Bet', key: 'threeBet', hasSeparator: true },
  { title: 'Fold to 3-Bet', key: 'foldToThreeBet', hasSeparator: false },
  { title: 'C-Bet', key: 'cbet', hasSeparator: true },
  { title: 'Fold to C-Bet', key: 'foldToCbet', hasSeparator: true },
  { title: 'Steal', key: 'steal', hasSeparator: true },
  { title: 'Check/Raise', key: 'checkRaise', hasSeparator: false }
]
