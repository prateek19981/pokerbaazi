import { types } from 'mobx-state-tree'

/**
 * Cards details of every round on table.
 */
export const PokerTableViewAnimationEventModel = types.model('PokerTableViewTableAnimationEvent', {
  /**
   *  Type of the event.
   */
  eventType: types.string,

  /**
   *  Additional data for the event.
   */
  eventData: types.frozen(null),
})
