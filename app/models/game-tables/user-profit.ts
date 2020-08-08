import { types } from 'mobx-state-tree'

/**
 * Details of each user profit along with username.
 */
export const UserProfit = types.model('UserProfitModel', {
  /**
   * Username of a user.
   */
  userName: types.number,

  /**
   * Profit of a user.
   */
  profit: types.number,
})
