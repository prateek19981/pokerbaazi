import * as SFS2X from 'sfs2x-api'
import { ZOOM_JOIN_GAME_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function joinZoomGameRequest(this:SfsConnector, buyinAmount, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      buyInAmount: buyinAmount,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(ZOOM_JOIN_GAME_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processJoinZoomGame(this:SfsConnector, params) {

}

export default {
  requestMethod: joinZoomGameRequest,
  responseHandler: [{
    triggerAction: ZOOM_JOIN_GAME_REQUEST,
    processMethod: processJoinZoomGame
  }]
}
