import * as SFS2X from 'sfs2x-api'
import { RoomHandler } from '../../connector'
import { THROW_OBJECT } from '../sfs-connector-methods'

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
  try {
    console.log(fromSeatId, toSeatId, objectId)
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      fromSeatId: fromSeatId + 1,
      toSeatId: toSeatId + 1,
      objectId: objectId,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(THROW_OBJECT, data, this.room))
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: throwObject,
  responseHandlers: [
    {
      triggerAction: THROW_OBJECT,
      processMethod: processThrowObject,
    },
  ],
}
