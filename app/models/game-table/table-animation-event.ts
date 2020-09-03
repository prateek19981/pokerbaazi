import { types } from 'mobx-state-tree'
import { CardModel } from './card'
import { type } from 'ramda'

/**
 * Cards details of every round on table.
 */
export const TableAnimationEvent = types.model('TableAnimationEvent', {
  /**
   *  Time stamp of the event request received.
   */
  timeStamp: types.number,

  /**
   *  Type of the event.
   */
  eventType: types.string,

  /**
   *  Additional data for the event.
   */
  eventData: types.frozen(null),
})
