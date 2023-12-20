import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalRemoveChipsProps {
  table: PokerTableView | PokerTableViewNew
}

export interface PokerModalRemoveChipsRef {
  show: () => void
  hide: () => void
}

export interface ModalData {
  gameBigBlind: number | string
  gameSmallBlind: number | string
  gameId: number
  currentChips: number | string
  userStake: number | string
  gameMinBuyIn: number | string
  removeChips: boolean
  loaded: boolean
}

export interface SliderData {
  sliderContent: number | string
  gameMinBuyIn: number | string
}

export const InitialModalData: ModalData = {
  gameBigBlind: 1,
  gameSmallBlind: 1,
  gameId: 1,
  currentChips: 0,
  userStake: 0,
  gameMinBuyIn: 0,
  removeChips: true,
  loaded: false
}

export const InitialSliderData: SliderData = {
  sliderContent: `0`,
  gameMinBuyIn: 0,
}
