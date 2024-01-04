import { Ref } from 'react'
import Animated from 'react-native-reanimated'
import { BlockDealCardRef, DeckType } from '../../block-deal-cards'

export interface BlockCardsFanRef {
  setDeck: (backDeck: DeckType) => void
}

export interface BlockCardsFanProps {
  ref?: Ref<BlockDealCardRef>
  numberOfCards: number
  fanCardOpen: Animated.SharedValue<number>,
  seatId: number
}
