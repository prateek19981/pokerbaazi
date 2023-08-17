import { DummyRoomHandler } from '../../connector'
import { THROW_OBJECT } from '../dummy-connector-methods'

export function processThrowObject(this: DummyRoomHandler, response: any) {
  const result = {
    objectId: this.parseInt(response.objectId),
    toSeatId: this.parseInt(response.toSeatId),
    fromSeatId: this.parseInt(response.fromSeatId),
    timestamp: new Date(),
  }

  this.fireAnimationEvent('table-throw-objects-show', result)
}

export default {
  responseHandlers: [
    {
      triggerAction: THROW_OBJECT,
      processMethod: processThrowObject,
    },
  ],
}
