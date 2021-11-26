import * as SFS2X from 'sfs2x-api'
import { AUTO_POST_BB_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function autoPostBBRStateRequest(this:RoomHandler, isAutoPostBB, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      isAutoPostBB: isAutoPostBB,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(AUTO_POST_BB_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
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
