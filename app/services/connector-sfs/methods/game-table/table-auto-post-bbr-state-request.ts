import { AUTO_POST_BB_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function autoPostBBRStateRequest(this:RoomHandler, isAutoPostBB, room) {
  const params = { isAutoPostBB }
  this.sendExtensionRequest(AUTO_POST_BB_REQUEST, params, room)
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
    triggerAction: AUTO_POST_BB_REQUEST,
    processMethod: processAutoPostBB
  }]
}
