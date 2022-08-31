import { TAKE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function takeSeatRequest(this:RoomHandler, seatId, buyinAmount) {
  const params = {
    seatId: this.parseInt(seatId) + 1,
    buyinAmount: this.parseInt(buyinAmount)
  }
  this.sendExtensionRequest(TAKE_SEAT_REQUEST, params, this.room)
}

async function processTakeSeat(this:RoomHandler) {
  const gameState = {
    removeChips: true
  }

  this.gameState.setState(gameState)
}

export default {
  requestMethod: takeSeatRequest,
  responseHandlers: [{
    triggerAction: TAKE_SEAT_REQUEST,
    processMethod: processTakeSeat
  }]
}
