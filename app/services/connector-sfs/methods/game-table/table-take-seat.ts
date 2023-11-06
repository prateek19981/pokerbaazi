import { TABLE_EVENT } from '../sfs-connector-methods'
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
      TABLE_EVENT.TAKE_SEAT,
      params,
      this.room.name,
      [
        {
          triggerAction: TABLE_EVENT.TAKE_SEAT,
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
    triggerAction: TABLE_EVENT.TAKE_SEAT,
    processMethod: processTakeSeat
  }]
}
