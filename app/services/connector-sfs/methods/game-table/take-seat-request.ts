import * as SFS2X from 'sfs2x-api'
import { TAKE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function takeSeatRequest(this:RoomHandler, seatId, buyinAmount, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      seatId: seatId,
      buyinAmount: buyinAmount,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(TAKE_SEAT_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processTakeSeat(this:RoomHandler, params) {

}

export default {
  requestMethod: takeSeatRequest,
  responseHandlers: [{
    triggerAction: TAKE_SEAT_REQUEST,
    processMethod: processTakeSeat
  }]
}
