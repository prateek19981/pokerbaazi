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

async function processAutoPostBB(this:RoomHandler, params) {

}

export default {
  requestMethod: autoPostBBRStateRequest,
  responseHandlers: [{
    triggerAction: AUTO_POST_BB_REQUEST,
    processMethod: processAutoPostBB
  }]
}
