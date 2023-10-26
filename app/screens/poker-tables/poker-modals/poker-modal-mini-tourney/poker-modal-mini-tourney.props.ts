import { PokerTableStakeDetails } from '../../poker-table-main/poker-table-main-state.props'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalMiniTourneyProps {
  componentsRef: SharedComponentsRef
}

export interface PokerModalMiniTourneyComponentProps {
  data
  stakeDetails: PokerTableStakeDetails[]
  onTablePress: (arg) => Promise<void>
  renderContent: boolean
  error: boolean
  onHide: () => void
  onShow: () => void
  showLoader: boolean
  setShowLoader: (arg: boolean) => void
}

export interface PokerModalMiniTourneyContainerStyleProps {
  display: 'flex' | 'none' | undefined,
  position: 'relative' | 'absolute' | undefined,
}
