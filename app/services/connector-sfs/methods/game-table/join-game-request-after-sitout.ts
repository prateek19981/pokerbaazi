import * as SFS2X from 'sfs2x-api'
import { JOIN_GAME_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function joinGameRequestAfterSitOut(this:RoomHandler, doSitOut, sitOutType) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      doSitOut,
      sitOutType,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(JOIN_GAME_REQUEST, data, this.room))
  } catch (err) {
    console.error(err)
  }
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
