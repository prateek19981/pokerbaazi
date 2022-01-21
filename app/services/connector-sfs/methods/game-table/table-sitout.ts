import * as SFS2X from 'sfs2x-api'
import { SITOUT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function sitOutRequest(this: RoomHandler, doSitOut, sitOutType) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      doSitOut: doSitOut,
      sitOutType: sitOutType,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(SITOUT_REQUEST, data, this.room))
  } catch (err) {
    console.error(err)
  }
}

async function processSitOut(this: RoomHandler, params) {
  const reJoin = { timestamp: null }
  if (!params.sitOutMap.sitOutAll) {
    this.fireAnimationEvent('table-rejoin-hide', reJoin)
  }
}

export default {
  requestMethod: sitOutRequest,
  responseHandlers: [
    {
      triggerAction: SITOUT_REQUEST,
      processMethod: processSitOut,
    },
  ],
}
