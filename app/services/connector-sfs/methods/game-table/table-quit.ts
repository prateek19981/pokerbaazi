import * as SFS2X from 'sfs2x-api'
import { SEAT_INFO_REQUEST, TABLE_QUIT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function quitTable(this:RoomHandler) {
  try {
    const roomObject = this.sfs.getRoomByName(this.room._name)
    this.sfs.send(new SFS2X.ExtensionRequest(TABLE_QUIT_REQUEST, null, roomObject))
  } catch (err) {
    console.error(err)
  }
}

function processQuitTable(this:RoomHandler, response) {
  this.emit('auto_quit_table', response)
}

export default {
  requestMethod: quitTable,
  responseHandlers: [{
    triggerAction: SEAT_INFO_REQUEST,
    processMethod: processQuitTable
  }]
}
