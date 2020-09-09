import { types } from 'mobx-state-tree'

/**
 * Theme configuration of the table.
 */
export const PokerTableViewRoomConfigModel = types.model('PokerTableViewRoomConfig', {
  /**
   * Ante of a table.
   */
  ante: types.maybeNull(types.number),

  /**
   * Rake of a table.
   */
  rake: types.maybeNull(types.number),

  /**
   * Max players that can sit on table configured by user.
   */
  numberOfSeats: types.maybeNull(types.number),

  /**
   * Number of cards to be dealt.
   */
  numberOfCards: types.maybeNull(types.number),

  /**
   * Whether table is of anonymous type or not.
   */
  isAnonymous: types.maybeNull(types.number),

  /**
   * Whether RIT checkbox is checked or not.
   */
  ritCheckBox: types.maybeNull(types.boolean),

  /**
   * Time of player hand.
   */
  playerHandTime: types.maybeNull(types.number),

  /**
   * Anti banking time of a player.
   */
  antiBankingTime: types.maybeNull(types.number),

  /**
   * Extra time allotted to a user.
   */
  extraTime: types.maybeNull(types.number),
})
