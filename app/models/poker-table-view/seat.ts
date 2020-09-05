import { types } from 'mobx-state-tree'

/**
 *Details of all players sitting on table.
 */
export const Seat = types.model('Seat', {
  /**
   * Remaining user chips.
   */
  userChips: types.maybeNull(types.number),

  /**
   * Seat id of user playing game.
   */
  seatId: types.maybeNull(types.number),

  /**
   * Action of user.
   */
  caption: types.maybeNull(types.string),

  /**
   * User bet amount.
   */
  betAmount: types.maybeNull(types.number),

  /**
   * Username of user.
   */
  userName: types.maybeNull(types.string),

  /**
   * Avatar id of user.
   */
  avatarId: types.maybeNull(types.number),

  /**
   * Avatar image of user.
   */
  avatarImage: types.maybeNull(types.string),

  /**
   * Player id of user.
   */
  playerId: types.maybeNull(types.number),

  /**
   * Player level text.
   */
  level: types.maybeNull(types.string),

  /**
   * Player cards.
   */
  cards: types.maybeNull(types.array(types.string)),
})
