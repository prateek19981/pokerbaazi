import { Ref } from 'react'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { DURATION_TYPE } from '../../poker-table-view.config'

export interface RabbitData {
  cards: any[]
  translateX: number
}

export const InitialRabbitData: RabbitData = {
  cards: [],
  translateX: 0
}

export interface BlockRabbitCardsRef {
  runCards: () => void
  initCards: (theme: any, params: any, betRoundName: string) => void
  reset: () => void
}

export interface BlockRabbitCardsProps {
  ref: Ref<BlockRabbitCardsRef>
  table: PokerTableView
  duration: DURATION_TYPE
}
