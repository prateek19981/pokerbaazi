import { types } from 'mobx-state-tree'

/**
 * Details of user performing actions.
 */
export const UserAction = types.model('UserActionModel', {
  /**
   * Amount user has placed on table.
   */
  betAmount: types.maybeNull(types.number),

  /**
   * Action performed by user.
   */
  lastUserTurnAction: types.maybeNull(types.string),

  /**
   * Seat id of user playing game.
   */
  seatId: types.maybeNull(types.number),

  /**
   * Remaining user chips.
   */
  userChips: types.maybeNull(types.number),

  /**
   * Username of the user.
   */
  userName: types.maybeNull(types.string),
})
