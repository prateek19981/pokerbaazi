import { TAKE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function processTakeSeat(this:RoomHandler) {
}
async function takeSeatRequest(this:RoomHandler, seatId, buyinAmount) {
  const params = {
    seatId: this.parseInt(seatId) + 1,
    buyinAmount: this.parseFloat(buyinAmount)
  }
  try {
    await this.emitAsync(
      TAKE_SEAT_REQUEST,
      params,
      this.room.name,
      [
        {
          triggerAction: TAKE_SEAT_REQUEST,
          processMethod: processTakeSeat,
        },
      ],
    )
    return true
  } catch {
    return false
  }

}

export default {
  requestMethod: takeSeatRequest,
  responseHandlers: [{
    triggerAction: TAKE_SEAT_REQUEST,
    processMethod: processTakeSeat
  }]
}
