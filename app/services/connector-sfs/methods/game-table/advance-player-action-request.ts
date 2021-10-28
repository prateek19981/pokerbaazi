import * as SFS2X from 'sfs2x-api'
import {ADVANCE_PLAYER_ACTION_REQUEST} from '../sfs-connector-methods'
import {SfsConnector} from '../../connector'

async function advancePlayerActionRequest(this:SfsConnector, actionType, room) {
  try {
    const address = this.sfs['currentServerAddress']
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      actionType: actionType,
    })
    data.putUtfString('data', params)
    this.sfs[address].send(new SFS2X.ExtensionRequest(ADVANCE_PLAYER_ACTION_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processAdvanceAction(this:SfsConnector, params) {

}

export default {
  requestMethod: advancePlayerActionRequest,
  responseHandler: [{
    triggerAction: ADVANCE_PLAYER_ACTION_REQUEST,
    processMethod: processAdvanceAction
  }]
}
