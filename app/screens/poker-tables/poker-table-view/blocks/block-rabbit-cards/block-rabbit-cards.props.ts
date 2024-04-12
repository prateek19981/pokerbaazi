import { Ref } from 'react'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { CardType } from '@assets'

export interface RabbitData {
  cards: Array<CardType | ''>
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
