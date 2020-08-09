import { types } from 'mobx-state-tree'
import { Card } from './card'

/**
 * Details of cards present on table, cards user have, and the best hand cards.
 */
export const UserBestHand = types.model('UserBestHandModel', {
  /**
   * Seat id of winner.
   */
  playerId: types.number,

  /**
   * Index of winner.
   */
  index: types.number,

  /**
   * Win amount from pot.
   */
  winAmountFromPot: types.number,

  /**
   * Actual win amount after rake.
   */
  actualWinAmount: types.number,

  /**
   * Cards of winner.
   */
  userCards: types.optional(types.array(Card), []),

  /**
   * Table cards.
   */
  tableCards: types.optional(types.array(Card), []),

  /**
   * Best hand cards of winner.
   */
  bestHandCards: types.optional(types.array(Card), []),

  /**
   * Information of hand of winner.
   */
  handInfo: types.optional(types.string, ''),

  /**
   * Hand rank of cards of winner.
   */
  handRank: types.optional(types.string, ''),
})
