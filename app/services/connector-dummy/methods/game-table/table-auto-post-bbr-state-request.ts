import { AUTO_POST_BB_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'

function getPostBlindInfo(this: DummyRoomHandler, params: any) {
  const result = { gamePostBlind: false, showPostBlindCheckbox: false, timestamp: params.timestamp }

  result.gamePostBlind = params.autoPostBB
  result.showPostBlindCheckbox = params.showAutoPostBB

  return result
}

async function processAutoPostBB(this:DummyRoomHandler, params) {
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
  responseHandlers: [{
    triggerAction: AUTO_POST_BB_REQUEST,
    processMethod: processAutoPostBB
  }]
}
