import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function removeUserChips(this: RoomHandler, enableAutoBuyout: boolean, buyoutAmount: number) {
  const params = { enableAutoBuyout, buyoutAmount }
  this.sendExtensionRequest(TABLE_EVENT.AOF_REMOVE_CHIPS, params, this.room)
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
    triggerAction: TABLE_EVENT.AOF_REMOVE_CHIPS,
    processMethod: processRemoveUserChips
  }]
}
