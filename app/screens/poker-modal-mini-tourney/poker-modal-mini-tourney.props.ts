import { PokerTableStakeDetails } from '../poker-table-main/poker-table-main-state.props'
import { MutableRefObject } from 'react'
import { ActivityIndicator, View } from 'react-native'

export interface PokerModalMiniTourneyProps { }

export interface PokerModalMiniTourneyComponentProps {
  data
  stakeDetails: PokerTableStakeDetails[]
  onTablePress: (arg) => Promise<void>
  renderContent: boolean
  onHide: () => void
  setModalOpen: () => void
  loaderContainerRef: MutableRefObject<View>
  loaderRef: MutableRefObject<ActivityIndicator>
}
