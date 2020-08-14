import { types } from 'mobx-state-tree'
import { CardModel } from './card'
import { UserBestHandModel } from './user-best-hand'

/**
 * Details of winner.
 */
export const WinnerDetailsModel = types.model('WinnerDetails', {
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
  winnerList: types.optional(types.array(UserBestHandModel), []),

  /**
   * Kicker cards of winner.
   */
  kickerCards: types.array(CardModel),

  /**
   * Details of winner hand.
   */
  winnersHandInfo: types.string,
})
