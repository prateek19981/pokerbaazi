import * as SFS2X from 'sfs2x-api'
import { RESERVE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'

async function reserveSeatRequest(this:RoomHandler, seatId, reserveAnySeat, reserve) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      seatId: seatId,
      reserveAnySeat: reserveAnySeat,
      reserve: reserve,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(RESERVE_SEAT_REQUEST, data, this.room))
  } catch (err) {
    console.error(err)
  }
}

async function processReserveSeat(this:RoomHandler, params) {
  console.log(params, 'params')
}

export default {
  requestMethod: reserveSeatRequest,
  responseHandlers: [{
    triggerAction: RESERVE_SEAT_REQUEST,
    processMethod: processReserveSeat
  }]
}
