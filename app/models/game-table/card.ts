import { types } from 'mobx-state-tree'

export const cardSuits = ['CLUBS', 'HEARTS', 'SPADES', 'DIAMONDS']
export const cardValues = [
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
 * Details of cards on the table.
 */
export const CardModel = types.model('Card', {
  /**
   *  Suit of the card.
   */
  suit: types.enumeration(cardSuits),

  /**
   *  Value of the card.
   */
  value: types.enumeration(cardValues),
})
