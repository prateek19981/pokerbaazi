import { TABLE_EVENT, ZOOM_LOBBY_EVENT } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'
import { roomManager } from '@services'
import { SITOUT_MESSAGE_ID } from '../../constants'

async function sitOutRequest(this: RoomHandler, doSitOut, sitOutType, id, roomName) {
  const params = { doSitOut, sitOutType, ...(id && { id }) }
  const roomObject = this.sfs.getRoomByName(roomName)
  const eventName = id ? ZOOM_LOBBY_EVENT.SIT_OUT : TABLE_EVENT.SIT_OUT
  this.sendExtensionRequest(eventName, params, roomObject)
}

async function processSitOut(this: SfsConnector | RoomHandler, response) {
  const gameState = {
    sitOutNextHand: this.parseBool(response.sitOutMap.sitOutNextHand),
    message: response.msg,
    messageId: response.msgId,
    timestamp: null
  }

  gameState.messageId === SITOUT_MESSAGE_ID.AutoSitOut && this.fireAnimationEvent('table-rejoin-modal-show', gameState)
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
      triggerAction: TABLE_EVENT.SIT_OUT,
      processMethod: processSitOut,
    },
    {
      triggerAction: ZOOM_LOBBY_EVENT.SIT_OUT,
      processMethod: processSitOut,
    }
  ],
}
