import * as SFS2X from 'sfs2x-api'
import { TOPUP_LOAD_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function topUpLoadRequest(this:RoomHandler, isOverride, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      isOverride: isOverride,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(TOPUP_LOAD_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processTopUpLoad(this:RoomHandler, params) {

}

export default {
  requestMethod: topUpLoadRequest,
  responseHandlers: [{
    triggerAction: TOPUP_LOAD_REQUEST,
    processMethod: processTopUpLoad
  }]
}
