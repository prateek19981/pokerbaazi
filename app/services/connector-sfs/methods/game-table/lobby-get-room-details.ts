import * as SFS2X from 'sfs2x-api'
import { LOBBY_ROOM_DETAILS } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function getRoomDetails(this:RoomHandler, configId) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      id: configId,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(LOBBY_ROOM_DETAILS, data))
  } catch (err) {
    console.error(err)
  }
}

async function processRoomDetails(this:RoomHandler, params) {

}

export default {
  requestMethod: getRoomDetails,
  responseHandlers: [{
    triggerAction: LOBBY_ROOM_DETAILS,
    processMethod: processRoomDetails
  }]
}
