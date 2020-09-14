import { types } from 'mobx-state-tree'

/**
 * Tournament Message Details.
 */
export const PokerTableViewTourneyMessageDetailsModel = types.model('PokerTableViewTourneyMessageDetails', {
  /**
   * Type of modal to open.
   */
  modalType: types.optional(types.maybeNull(types.number), 0),

  /**
   * Type of modal to open.
   */
  windowType: types.optional(types.maybeNull(types.number), 0),

  /**
   * Remaining minutes of timer.
   */
  remainingMinutes: types.optional(types.maybeNull(types.number), 0),

  /**
   * Remaining seconds of timer.
   */
  remainingSeconds: types.optional(types.maybeNull(types.number), 0),

  /**
   * Whether player is in game or not.
   */
  playerInGame: false,

  /**
   * Message to show on table.
   */
  message: types.optional(types.maybeNull(types.string), ''),
})
