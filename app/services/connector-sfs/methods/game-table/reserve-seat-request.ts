import * as SFS2X from 'sfs2x-api'
import { RESERVE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

let pendingGameState = null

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

async function processReserveSeat(this: RoomHandler, response: any) {
  const source = response
  const result = { seatId: null, gameHandId: null, status: null, timestamp: 0 }
  const gameState: any = { }
  const hideState: any = { }

  hideState.timestamp = null

  result.seatId = this.parseInt(source.seatId) // To be changed
  result.status = 'reserved'
  result.gameHandId = this.parseInt(source.handId)
  result.timestamp = source.timestamp

  if (this.parseInt(source.userId) === this.sfs.username) {   // userId not coming
    gameState.reserveSeatMessage = this.parseString(source.message)
    gameState.userStake = this.parseFloat(source.balance)
    gameState.gameMinBuyIn = this.parseFloat(source.minBuyIn)
    gameState.gameMaxBuyIn = this.parseFloat(source.maxBuyIn)
    gameState.reservedSeatId = this.parseInt(source.seatId)
    gameState.messageCode = this.parseInt(source.header) // not available

    if (!source.calledFromWaitList) { // not available
      gameState.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reserveTimer)
    }

    gameState.timestamp = source.timestamp

    if (!source.calledFromWaitList) {
      // Data Event
      this.fireDataEvent('table-reserve-seat', gameState)
    } else if (pendingGameState?.reserveSeatTimer) {

      gameState.reserveSeatTimer = pendingGameState.reserveSeatTimer

      this.fireDataEvent('table-reserve-seat', gameState)

      this.fireAnimationEvent('table-buy-in-open', hideState)
      pendingGameState = null

    } else {
      pendingGameState = gameState
    }

    if (!source.message) {
      // Animation Events
      this.fireAnimationEvent('table-player-status', result)
    }

  } else {
    // Animation Events
    this.fireAnimationEvent('table-player-status', result)
  }

  return gameState

}

export default {
  requestMethod: reserveSeatRequest,
  responseHandlers: [{
    triggerAction: RESERVE_SEAT_REQUEST,
    processMethod: processReserveSeat
  }]
}
