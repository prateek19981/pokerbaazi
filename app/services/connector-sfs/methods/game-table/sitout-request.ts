import * as SFS2X from 'sfs2x-api'
import { SITOUT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function sitOutRequest(this:RoomHandler, doSitOut, sitOutType, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      doSitOut: doSitOut,
      sitOutType: sitOutType,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(SITOUT_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processSitOut(this:RoomHandler, params) {

}

export default {
  requestMethod: sitOutRequest,
  responseHandlers: [{
    triggerAction: SITOUT_REQUEST,
    processMethod: processSitOut
  }]
}
