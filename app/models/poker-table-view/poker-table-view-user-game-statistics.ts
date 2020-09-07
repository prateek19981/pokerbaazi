import { types } from 'mobx-state-tree'

/**
 * User statistics of current playing games.
 */
export const PokerTableViewUserGameStatisticsDetailsModel = types.model('PokerTableViewUserGameStatisticsDetails', {
  /**
   * Number of hands user already played in the game.
   */
  numberOfPlayedHands: types.maybeNull(types.number),

  /**
   * Number of hands user has won in the game.
   */
  wonHands: types.maybeNull(types.number),

  /**
   * Profit amount.
   */
  profit: types.maybeNull(types.number),

  /**
   * Whether to show down or not.
   */
  showDown: types.maybeNull(types.number),

  /**
   * Whether to no show down or not.
   */
  noShowDown: types.maybeNull(types.number),

  /**
   * Whether to see flop or not.
   */
  flopSeen: types.maybeNull(types.number),

  /**
   * Whether to se flop or not on small blind.
   */
  flopSeenOnSB: types.maybeNull(types.number),

  /**
   * Whether to se flop or not on big blind.
   */
  flopSeenOnBB: types.maybeNull(types.number),

  /**
   * Whether to se flop or not on other than big or small blind.
   */
  flopSeenOther: types.maybeNull(types.number),

  /**
   * Total buy in amount of user.
   */
  totalBuyin: types.maybeNull(types.number),
})
