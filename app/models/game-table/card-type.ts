import { types } from 'mobx-state-tree'
import { CardModel } from './card'

/**
 * Cards details of every round on table.
 */
export const CardTypeModel = types.model('CardType', {
  /**
   *  Flop round table card details.
   */
  flop: types.optional(types.array(CardModel), []),

  /**
   *  Turn round table card details.
   */
  turn: types.optional(types.array(CardModel), []),

  /**
   *  River round table card details.
   */
  river: types.optional(types.array(CardModel), []),
})
