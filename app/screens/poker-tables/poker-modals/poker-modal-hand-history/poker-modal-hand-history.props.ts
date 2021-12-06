import { PokerTableHandHistoryItemModel } from '../poker-table-main/poker-table-main-state.props'
import { MutableRefObject } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'

export interface PokerModalHandHistoryComponentProps {
  handHistory: PokerTableHandHistoryItemModel[]
  onHide: () => void
  renderContent: boolean
  smallBlind: number
  bigBlind: number
  gameId: number
  setModalOpen: () => void
  loaderContainerRef: MutableRefObject<View>
  loaderRef: MutableRefObject<ActivityIndicator>
}

export interface PokerModalHandHistoryProps {
  componentsRef: SharedComponentsRef
}
