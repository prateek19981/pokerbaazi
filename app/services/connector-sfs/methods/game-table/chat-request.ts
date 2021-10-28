import * as SFS2X from 'sfs2x-api'
import { CHATING_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function chatRequest(this:SfsConnector, message, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      message: message,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(CHATING_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processChat(this:SfsConnector, params) {

}

export default {
  requestMethod: chatRequest,
  responseHandler: [{
    triggerAction: CHATING_REQUEST,
    processMethod: processChat
  }]
}
