import { types } from 'mobx-state-tree'

/**
 * Details of each user profit along with username.
 */
export const UserProfitModel = types.model('UserProfit', {
  /**
   * Username of a user.
   */
  userName: types.number,

  /**
   * Profit of a user.
   */
  profit: types.number,
})
