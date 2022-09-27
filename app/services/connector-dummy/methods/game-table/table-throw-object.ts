import { DummyRoomHandler } from '../../connector'
import { THROW_OBJECT } from '../dummy-connector-methods'

function processThrowObject(this: DummyRoomHandler, response: any) {
  if (response.message !== 'Success.') {
    this.fireAnimationEvent('table-throw-objects-message', { message: response.message })
  } else {
    const result = {
      objectId: this.parseInt(response.objectId),
      toSeatId: this.parseInt(response.toSeatId) - 1,
      fromSeatId: this.parseInt(response.fromSeatId) - 1,
      timestamp: response.timestamp,
    }

    this.fireAnimationEvent('table-throw-objects-show', result)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: THROW_OBJECT,
      processMethod: processThrowObject,
    },
  ],
}
