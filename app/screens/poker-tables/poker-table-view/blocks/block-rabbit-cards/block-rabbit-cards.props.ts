import { Ref } from 'react'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

export interface RabbitData {
  cards: any[]
  translateX: number
}

export const InitialRabbitData: RabbitData = {
  cards: [],
  translateX: 0
}

export interface BlockRabbitCardsRef {
  runCards: (params: any, betRoundName: string) => void
  initCards: (theme: any) => void
  reset: () => void
}

export interface BlockRabbitCardsProps {
  ref: Ref<BlockRabbitCardsRef>
  table: PokerTableView
}
