import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function autoPostBBRStateRequest(this:RoomHandler, isAutoPostBB) {
  const params = { isAutoPostBB }
  this.sendExtensionRequest(TABLE_EVENT.AUTO_POST_BB, params, this.room)
}

function getPostBlindInfo(this: RoomHandler, params: any) {
  const result = { gamePostBlind: false, showPostBlindCheckbox: false, timestamp: params.timestamp }

  result.gamePostBlind = params.autoPostBB
  result.showPostBlindCheckbox = params.showAutoPostBB

  return result
}

async function processAutoPostBB(this:RoomHandler, params) {
  const hideState: any = { }
  const postBlinds = getPostBlindInfo.call(this, params)
  hideState.timestamp = null

  if (postBlinds.showPostBlindCheckbox) {
    this.fireAnimationEvent('table-post-blinds-show', postBlinds)
  } else {
    this.fireAnimationEvent('table-post-blinds-hide', hideState)
  }

}

export default {
  requestMethod: autoPostBBRStateRequest,
  responseHandlers: [{
    triggerAction: TABLE_EVENT.AUTO_POST_BB,
    processMethod: processAutoPostBB
  }]
}
