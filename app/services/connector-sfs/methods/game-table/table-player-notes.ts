import * as SFS2X from 'sfs2x-api'
import { PLAYER_NOTES_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function playerNotesRequest(this:RoomHandler, notes, type, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      notes: notes,
      type: type,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(PLAYER_NOTES_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processPlayerNotes(this:RoomHandler, params) {

}

export default {
  requestMethod: playerNotesRequest,
  responseHandlers: [{
    triggerAction: PLAYER_NOTES_REQUEST,
    processMethod: processPlayerNotes
  }]
}
