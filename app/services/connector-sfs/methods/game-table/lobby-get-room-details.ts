import { LOBBY_ROOM_DETAILS } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function getRoomDetails(this:RoomHandler, configId) {
  const params = { id: configId }
  this.sendExtensionRequest(LOBBY_ROOM_DETAILS, params)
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
