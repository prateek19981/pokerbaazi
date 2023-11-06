import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'

function processThrowObject(this: RoomHandler, response: any) {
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

async function throwObject(this: RoomHandler, fromSeatId: number, toSeatId: number, objectId: number) {
  const params = {
    fromSeatId: fromSeatId + 1,
    toSeatId: toSeatId + 1,
    objectId,
  }
  this.sendExtensionRequest(TABLE_EVENT.THROW_OBJECT, params, this.room)
}

export default {
  requestMethod: throwObject,
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.THROW_OBJECT,
      processMethod: processThrowObject,
    },
  ],
}
