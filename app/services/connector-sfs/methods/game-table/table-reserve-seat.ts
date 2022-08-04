import { RESERVE_SEAT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Logger } from '@utils'

let pendingGameState = null

async function processReserveSeat(this: RoomHandler, response: any) {
  const source = response
  const result = { seatId: null, gameHandId: null, status: null, timestamp: 0 }
  const gameState: any = { }
  const buyInState: any = { }

  buyInState.timestamp = null
  result.seatId = this.parseInt(source.seatId) - 1
  result.status = 'reserved'
  result.gameHandId = this.parseInt(source.handId)
  result.timestamp = source.timestamp

  gameState.reserveSeatMessage = this.parseString(source.message)
  gameState.userStake = this.parseFloat(source.balance)
  gameState.gameMinBuyIn = this.parseFloat(source.minBuyIn || source.minBuyin)
  gameState.gameMaxBuyIn = this.parseFloat(source.maxBuyIn || source.maxBuyin)
  gameState.reservedSeatId = this.parseInt(source.seatId)
  gameState.messageCode = this.parseInt(source.header) // not available
  buyInState.messageCode = this.parseInt(source.header)

  if (!source.calledFromWaitList) {
    // not available
    gameState.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reserveTimer)
  }

  gameState.timestamp = source.timestamp

  if (!source.calledFromWaitList) {
    // Data Event
    this.fireDataEvent('table-reserve-seat', gameState)
  } else if (pendingGameState?.reserveSeatTimer) {
    gameState.reserveSeatTimer = pendingGameState.reserveSeatTimer

    this.fireDataEvent('table-reserve-seat', gameState)

    this.fireAnimationEvent('table-buy-in-open', buyInState)
    pendingGameState = null
  } else {
    pendingGameState = gameState
  }

  // Animation Events
  this.fireAnimationEvent('table-player-status', result)

  return gameState
}

async function reserveSeatRequest(this: RoomHandler, seatId, reserveAnySeat, reserve) {
  try {
    const data = {
      seatId: this.parseInt(seatId) + 1,
      reserveAnySeat: this.parseBool(reserveAnySeat),
      reserve: this.parseBool(reserve),
    }

    const response: any = await this.emitAsync(
      RESERVE_SEAT_REQUEST,
      data,
      this.room.name,
      [
        {
          triggerAction: RESERVE_SEAT_REQUEST,
          processMethod: processReserveSeat,
        },
      ],
      10000,
    )

    return response[RESERVE_SEAT_REQUEST]
  } catch (err) {
    Logger.log('Error in reserve seat request - ', err)
  }
}

export default {
  requestMethod: reserveSeatRequest,
  responseHandlers: [{
    triggerAction: RESERVE_SEAT_REQUEST,
    processMethod: processReserveSeat
  }]
}
