import * as SFS2X from 'sfs2x-api'
import { PLAYER_NOTES_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function playerNotesRequest(this:SfsConnector, notes, type, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      notes: notes,
      type: type,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(PLAYER_NOTES_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processPlayerNotes(this:SfsConnector, params) {

}

export default {
  requestMethod: playerNotesRequest,
  responseHandler: [{
    triggerAction: PLAYER_NOTES_REQUEST,
    processMethod: processPlayerNotes
  }]
}
