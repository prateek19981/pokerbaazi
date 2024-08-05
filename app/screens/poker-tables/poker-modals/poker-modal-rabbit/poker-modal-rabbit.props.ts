import { PokerTableType } from '@models'
import { Ref } from 'react'

export interface PokerModalRabbitRef {
  show: () => void
  hide: () => void
}

export interface PokerModalRabbitProps {
  ref: Ref<PokerModalRabbitRef>
  table: PokerTableType
}

export interface RabbitButtonData {
  visible: boolean
  showTapEmoji: boolean
}

export const InitialRabbitButtonData: RabbitButtonData = {
  visible: false,
  showTapEmoji: false
}
