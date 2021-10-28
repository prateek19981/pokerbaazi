import * as SFS2X from 'sfs2x-api'
import {LEAVE_SEAT_REQUEST} from '../sfs-connector-methods'
import {SfsConnector} from '../../connector'

async function leaveSeatRequest(this:SfsConnector, room) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(LEAVE_SEAT_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

async function processLeaveSeat(this:SfsConnector, params) {

}

export default {
  requestMethod: leaveSeatRequest,
  responseHandler: [{
    triggerAction: LEAVE_SEAT_REQUEST,
    processMethod: processLeaveSeat
  }]
}
