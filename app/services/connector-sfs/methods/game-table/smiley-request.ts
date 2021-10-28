import * as SFS2X from 'sfs2x-api'
import { SMILY_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function smileyRequest(this:SfsConnector, smilyId, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      smilyId: smilyId,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(SMILY_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processSmiley(this:SfsConnector, params) {

}

export default {
  requestMethod: smileyRequest,
  responseHandler: [{
    triggerAction: SMILY_REQUEST,
    processMethod: processSmiley
  }]
}
