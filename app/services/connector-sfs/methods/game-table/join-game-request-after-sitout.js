import * as SFS2X from 'sfs2x-api'
import { JOIN_GAME_REQUEST } from '../sfs-connector-methods'

async function joinGameRequestAfterSitOut(doSitOut, sitOutType, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      doSitOut: doSitOut,
      sitOutType: sitOutType,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(JOIN_GAME_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processJoinGameAfterSitOut(params) {

}

export default {
  triggerMethod: joinGameRequestAfterSitOut,
  processMethod: processJoinGameAfterSitOut
}
