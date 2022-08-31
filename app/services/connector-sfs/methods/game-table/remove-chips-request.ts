import { REMOVE_CHIPS_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function removeUserChips(this: RoomHandler, enableAutoBuyout: boolean, maxChips: number) {
  const params = { enableAutoBuyout, maxChips }
  this.sendExtensionRequest(REMOVE_CHIPS_REQUEST, params, this.room)
}

async function processRemoveUserChips(this:RoomHandler, response) {
  const gameState = {
    removeChips: false
  }
  if (response) {
    gameState.removeChips = response.autoBuyoutEnabled
  }
  this.gameState.setState(gameState)
}

export default {
  requestMethod: removeUserChips,
  responseHandlers: [{
    triggerAction: REMOVE_CHIPS_REQUEST,
    processMethod: processRemoveUserChips
  }]
}
