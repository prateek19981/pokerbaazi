import * as SFS2X from 'sfs2x-api'
import { RESERVE_SEAT_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function reserveSeatRequest(this:SfsConnector, seatId, reserveAnySeat, reserve, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      seatId: seatId,
      reserveAnySeat: reserveAnySeat,
      reserve: reserve,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(RESERVE_SEAT_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processReserveSeat(this:SfsConnector, params) {

}

export default {
  triggerMethod: reserveSeatRequest,
  processMethod: processReserveSeat
}
