import { Ref } from 'react'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalRabbitRef {
  show: () => void
  hide: () => void
}

export interface PokerModalRabbitProps {
  ref: Ref<PokerModalRabbitRef>
  table: PokerTableView
}

export interface RabbitButtonData {
  visible: boolean
  showTapEmoji: boolean
}

export const InitialRabbitButtonData: RabbitButtonData = {
  visible: false,
  showTapEmoji: false
}
