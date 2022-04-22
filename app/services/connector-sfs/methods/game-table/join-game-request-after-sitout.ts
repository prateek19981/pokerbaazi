import { JOIN_GAME_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function joinGameRequestAfterSitOut(this:RoomHandler, doSitOut, sitOutType) {
  const params = { doSitOut, sitOutType }
  this.sendExtensionRequest(JOIN_GAME_REQUEST, params, this.room)
}

async function processJoinGameAfterSitOut(this:RoomHandler, params) {

}

export default {
  requestMethod: joinGameRequestAfterSitOut,
  responseHandlers: [{
    triggerAction: JOIN_GAME_REQUEST,
    processMethod: processJoinGameAfterSitOut
  }]
}
