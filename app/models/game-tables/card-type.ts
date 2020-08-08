import { types } from 'mobx-state-tree'
import { Card } from './card'

/**
 * Cards details of every round on table
 */
export const CardType = types.model('CardTypeModel', {
  /**
   *  Flop round table card details
   */
  flop: types.optional(types.array(Card), []),

  /**
   *  Turn round table card details
   */
  turn: types.optional(types.array(Card), []),

  /**
   *  River round table card details
   */
  river: types.optional(types.array(Card), []),
})
