import * as SFS2X from 'sfs2x-api'
import { QUIT_TABLE_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function quitTableRequest(this:SfsConnector, room) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(QUIT_TABLE_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

export default {
  triggerMethod: quitTableRequest
}
