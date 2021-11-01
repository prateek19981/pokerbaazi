import * as SFS2X from 'sfs2x-api'
import { LEAVE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function leaveSeatRequest(this:RoomHandler, room) {
  try {
    this.sfs.send(new SFS2X.ExtensionRequest(LEAVE_SEAT_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

async function processLeaveSeat(this:RoomHandler, params) {

}

export default {
  requestMethod: leaveSeatRequest,
  responseHandlers: [{
    triggerAction: LEAVE_SEAT_REQUEST,
    processMethod: processLeaveSeat
  }]
}
