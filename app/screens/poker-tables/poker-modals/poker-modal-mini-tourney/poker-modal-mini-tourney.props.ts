import { PokerTableStakeDetails } from '../../poker-table-main/poker-table-main-state.props'
import { MutableRefObject } from 'react'
import { ActivityIndicator, View } from 'react-native'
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
  setModalOpen: () => void
  loaderContainerRef: MutableRefObject<View>
  loaderRef: MutableRefObject<ActivityIndicator>
}
