import * as SFS2X from 'sfs2x-api'
import { TAKE_SEAT_REQUEST } from '../sfs-connector-methods'

export default async function joinGameRequest(seatId, buyinAmount, room) {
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
