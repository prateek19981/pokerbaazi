import * as SFS2X from 'sfs2x-api'
import { TAKE_SEAT_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function takeSeatRequest(this:SfsConnector, seatId, buyinAmount, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      seatId: seatId,
      buyinAmount: buyinAmount,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(TAKE_SEAT_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processTakeSeat(this:SfsConnector, params) {

}

export default {
  requestMethod: takeSeatRequest,
  responseHandler: [{
    triggerAction: TAKE_SEAT_REQUEST,
    processMethod: processTakeSeat
  }]
}
