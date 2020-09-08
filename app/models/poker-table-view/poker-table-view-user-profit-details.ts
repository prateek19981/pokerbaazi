import { types } from 'mobx-state-tree'

/**
 * Details of each user profit on the table.
 */
export const PokerTableViewUserProfitDetailsModel = types.model('PokerTableViewUserProfitDetails', {
  /**
   * Username of a user.
   */
  userName: types.string,

  /**
   * Profit of a user.
   */
  profit: types.number,

  /**
   * User id of a user.
   */
  userId: types.number,

  /**
   * BuyIn of the table.
   */
  buyIn: types.number,
})
