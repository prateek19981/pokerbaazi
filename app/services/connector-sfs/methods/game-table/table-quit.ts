import * as SFS2X from 'sfs2x-api'
import { TABLE_QUIT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function quitTable(this:RoomHandler) {
  try {
    this.sfs.send(new SFS2X.ExtensionRequest(TABLE_QUIT_REQUEST, null, this.room))
  } catch (err) {
    console.error(err)
  }
}

function processQuitTable(this:RoomHandler, response) {
  const findingOpponents = { timestamp: null }
  this.emit('auto_quit_table', response)
  // Show finding opponents only for table shuffling and fold
  if (response.code === 2 && response.code === 3) {
    this.fireAnimationEvent('table-show-finding-opponents', findingOpponents)
  }
}

export default {
  requestMethod: quitTable,
  responseHandlers: [{
    triggerAction: TABLE_QUIT_REQUEST,
    processMethod: processQuitTable
  }]
}
