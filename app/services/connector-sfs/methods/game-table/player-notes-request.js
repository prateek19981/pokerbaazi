import * as SFS2X from 'sfs2x-api'
import { PLAYER_NOTES_REQUEST } from '../sfs-connector-methods'

async function playerNotesRequest(notes, type, room) {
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

async function processPlayerNotes(params) {

}

export default {
  triggerMethod: playerNotesRequest,
  processMethod: processPlayerNotes
}
