import { PokerTableType } from '../../../../models/poker-tables'

export interface PokerModalRemoveChipsProps {
  table: PokerTableType
}

export interface PokerModalRemoveChipsRef {
  show: () => void
  hide: () => void
}

export interface RemoveChipsData {
  gameBigBlind: number
  gameSmallBlind: number
  gameId: number
  currentChips: number
  gameMinBuyIn: number
  removeChips: boolean
  loaded: boolean
}

export interface SliderData {
  sliderContent: number | string
  gameMinBuyIn: number | string
}

export const InitialModalData: RemoveChipsData = {
  gameBigBlind: 1,
  gameSmallBlind: 1,
  gameId: 1,
  currentChips: 0,
  gameMinBuyIn: 0,
  removeChips: false,
  loaded: false
}
