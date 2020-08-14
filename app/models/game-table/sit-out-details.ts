import { types } from 'mobx-state-tree'

/**
 * Sit out details model containing each round sit out details.
 */
export const SitOutDetailsModel = types.model('SitOutDetails', {
  /**
   * Sit out from all tables.
   */
  sitOutAll: types.boolean,

  /**
   * Sit out from tourney tables.
   */
  sitOutTourney: types.boolean,

  /**
   * Sit out on next hand.
   */
  sitOutNextHand: types.boolean,

  /**
   * Sit out on next big blind.
   */
  sitOutNextBB: types.boolean,

  /**
   * Sit out on cash.
   */
  sitOutCash: types.boolean,
})
