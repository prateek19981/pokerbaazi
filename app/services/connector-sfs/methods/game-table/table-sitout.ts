import { SITOUT_REQUEST, ZOOM_LOBBY_SITOUT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'

async function sitOutRequest(this: RoomHandler, doSitOut, sitOutType, id, roomName) {
  const params = { doSitOut, sitOutType, ...(id && { id }) }
  const roomObject = this.sfs.getRoomByName(roomName)
  console.log(roomObject, '----roomObject---', id)
  const eventName = id ? ZOOM_LOBBY_SITOUT_REQUEST : SITOUT_REQUEST
  this.sendExtensionRequest(eventName, params, roomObject)
}

async function processSitOut(this: SfsConnector | RoomHandler, response) {
  const gameState = {
    sitOutNextHand: this.parseBool(response.sitOutMap.sitOutNextHand),
    timestamp: null
  }

  this.fireDataEvent('table-sitout-state-update', gameState)
}

export default {
  requestMethod: sitOutRequest,
  responseHandlers: [
    {
      triggerAction: SITOUT_REQUEST,
      processMethod: processSitOut,
    },
    {
      triggerAction: ZOOM_LOBBY_SITOUT_REQUEST,
      processMethod: processSitOut,
    }
  ],
}
