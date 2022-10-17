import { SITOUT_REQUEST, ZOOM_LOBBY_SITOUT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'
import { roomManager } from '@services'

async function sitOutRequest(this: RoomHandler, doSitOut, sitOutType, id, roomName) {
  const params = { doSitOut, sitOutType, ...(id && { id }) }
  const roomObject = this.sfs.getRoomByName(roomName)
  const eventName = id ? ZOOM_LOBBY_SITOUT_REQUEST : SITOUT_REQUEST
  this.sendExtensionRequest(eventName, params, roomObject)
}

async function processSitOut(this: SfsConnector | RoomHandler, response) {
  const gameState = {
    sitOutNextHand: this.parseBool(response.sitOutMap.sitOutNextHand),
    timestamp: null
  }

  if (response.id) {
    // For handling sitOut at flash lobby level
    const room = roomManager.getRoomUsingUniquePlayerId(response.id)
    room.roomHandler.gameState.setState(gameState)
  } else {
    (this as RoomHandler).gameState.setState(gameState)
  }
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
