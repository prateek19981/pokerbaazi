import * as SFS2X from 'sfs2x-api'
import { RoomHandler } from '../../connector'
import { THROW_OBJECT } from '../sfs-connector-methods'

function processThrowObject(this: RoomHandler, response: any) {
  if (response.message !== 'success') {
    this.fireAnimationEvent('table-throw-objects-message', { message: response.message })
  } else {
    const result = {
      objectId: this.parseInt(response.objectId),
      toSeatId: this.parseInt(response.toSeatIndex),
      fromSeatId: this.parseInt(response.fromSeatIndex),
      timestamp: response.timestamp,
    }

    this.fireAnimationEvent('table-throw-objects-show', result)
  }
}

async function throwObject(this: RoomHandler, fromSeatId: number, toSeatId: number, objectId: number) {
  try {
    const roomObject = this.sfs.getRoomByName(this.room._name)
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      roomId: this.room.id,
      gameType: this.roomProperties.gameType,
      sessionId: this.sfs.sessionId,
      fromSeatIndex: fromSeatId,
      toSeatIndex: toSeatId,
      objectId: objectId,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(THROW_OBJECT, data, roomObject))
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
