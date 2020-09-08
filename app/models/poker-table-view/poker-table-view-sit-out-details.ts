import { types } from 'mobx-state-tree'

/**
 * Sit out details model containing each round sit out details.
 */
export const PokerTableViewSitOutDetailsModel = types.model('PokerTableViewSitOutDetails', {
  /**
   * Sit out from all tables.
   */
  sitOutAll: false,

  /**
   * Sit out from tourney tables.
   */
  sitOutTourney: false,

  /**
   * Sit out on next hand.
   */
  sitOutNextHand: false,

  /**
   * Sit out on next big blind.
   */
  sitOutNextBB: false,

  /**
   * Sit out on cash.
   */
  sitOutCash: false,
})
