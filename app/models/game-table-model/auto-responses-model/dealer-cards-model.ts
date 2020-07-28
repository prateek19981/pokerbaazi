import { types } from 'mobx-state-tree'

export const suit = ['CLUBS', 'HEARTS', 'SPADES', 'DIAMONDS']
export const suitValues = [
  'TWO',
  'THREE',
  'FOUR',
  'FIVE',
  'SIX',
  'SEVEN',
  'EIGHT',
  'NINE',
  'TEN',
  'JACK',
  'QUEEN',
  'KING',
  'ACE',
]

/**
 * Details of cards on table
 */

const CardDetails = types.model('DealerCardDetailsModel', {
  /**
   *  Suit of a card
   */

  suit: types.enumeration(suit),

  /**
   *  Value of a card
   */

  value: types.enumeration(suitValues),
})

/**
 * Cards details of every round on table
 */

export const cardType = types.model('cardTypeModel', {
  /**
   *  Flop round table card details
   */

  FLOP: types.optional(types.array(CardDetails), []),

  /**
   *  Turn round table card details
   */

  TURN: types.optional(types.array(CardDetails), []),

  /**
   *  River round table card details
   */

  RIVER: types.optional(types.array(CardDetails), []),
})
