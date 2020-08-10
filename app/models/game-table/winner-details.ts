import { types } from 'mobx-state-tree'
import { Card } from './card'
import { UserBestHand } from './user-best-hand'

/**
 * Details of winner.
 */
export const WinnerDetails = types.model('WinnerDetailsModel', {
  /**
   * Pot id of winner.
   */
  potId: types.number,

  /**
   * Pot amount of winner.
   */
  potAmount: types.number,

  /**
   * Pot amount of winner after rake.
   */
  potAmountAfterRake: types.number,

  /**
   * Details of all winners.
   */
  winnerList: types.optional(types.array(UserBestHand), []),

  /**
   * Kicker cards of winner.
   */
  kickerCards: types.array(Card),

  /**
   * Details of winner hand.
   */
  winnersHandInfo: types.string,
})
