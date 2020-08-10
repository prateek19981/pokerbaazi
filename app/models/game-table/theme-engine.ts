import { types } from 'mobx-state-tree'

/**
 * Theme configuration of the user.
 */
export const ThemeEngineDetails = types.model('ThemeEngineDetailsModel', {
  /**
   * Sound configured by user.
   */
  soundType: types.maybeNull(types.number),

  /**
   * Background configured by user.
   */
  backGroundType: types.maybeNull(types.number),

  /**
   * Type of table.
   */
  tableType: types.maybeNull(types.number),

  /**
   * Back card theme configured by user.
   */
  backCardType: types.maybeNull(types.number),

  /**
   * Front card theme configured by user.
   */
  frontCardType: types.maybeNull(types.number),

  /**
   * Whether to show big blind details or not.
   */
  showBBDetails: types.maybeNull(types.number),

  /**
   * Whether to display hand strength details or not.
   */
  showHandStrength: types.maybeNull(types.number),

  /**
   * Whether to switch tables or not.
   */
  showTableSwitching: types.maybeNull(types.number),

  /**
   * Seat preference of user.
   */
  seatPreference: types.maybeNull(types.number),

  /**
   * Whether auto muck is on or off.
   */
  autoMuck: types.maybeNull(types.number),

  /**
   * Notes on a specific player.
   */
  updatePlayerNotes: types.maybeNull(types.number),
})
