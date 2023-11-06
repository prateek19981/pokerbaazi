import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Logger } from '@utils'

let pendingGameState = null

async function processReserveSeat(this: RoomHandler, response: any) {
  const result = { seatId: null, gameHandId: null, status: null, timestamp: 0 }
  const gameState: any = {}
  const buyInState: any = {}

  buyInState.timestamp = null
  result.seatId = this.parseInt(response.seatId) - 1
  result.status = response.reservedByOtherPlayer || response.isReserved ? 'reserved' : 'none'
  result.gameHandId = this.parseInt(response.gameHandId)
  result.timestamp = response.timestamp

  gameState.reserveSeatMessage = this.parseString(response.message)
  gameState.userStake = this.parseFloat(response.balance)
  gameState.gameMinBuyIn = this.parseFloat(response.minBuyIn || response.minBuyin)
  gameState.gameMaxBuyIn = this.parseFloat(response.maxBuyIn || response.maxBuyin)
  gameState.reservedSeatId = this.parseInt(response.seatId) - 1
  gameState.messageCode = this.parseInt(response.header || response.errorCode) // not available
  buyInState.messageCode = this.parseInt(response.header || response.errorCode)

  if (!response.calledFromWaitList) {
    // not available
    gameState.reserveSeatTimer = this.parseString(response.message) ? 0 : this.parseInt(response.reserveTimer)
  }

  gameState.timestamp = response.timestamp

  if (!response.calledFromWaitList) {
    // Data Event
    this.gameState.setState(gameState)
  } else if (pendingGameState?.reserveSeatTimer) {
    gameState.reserveSeatTimer = pendingGameState.reserveSeatTimer

    this.gameState.setState(gameState)

    this.fireAnimationEvent('table-buy-in-open', buyInState)
    pendingGameState = null
  } else {
    pendingGameState = gameState
  }

  // Animation Events
  this.fireAnimationEvent('table-player-status', result)

  return gameState
}

async function reserveSeatRequest(this: RoomHandler, seatId, reserve) {
  try {
    const data = {
      seatId: this.parseInt(seatId) + 1,
      reserveAnySeat: false,
      reserve: this.parseBool(reserve),
    }

    const response: any = await this.emitAsync(
      TABLE_EVENT.RESERVE_SEAT,
      data,
      this.room.name,
      [
        {
          triggerAction: TABLE_EVENT.RESERVE_SEAT,
          processMethod: processReserveSeat,
        },
      ],
      10000,
    )

    return response[TABLE_EVENT.RESERVE_SEAT]
  } catch (err) {
    Logger.log('Error in reserve seat request - ', err)
  }
}

export default {
  requestMethod: reserveSeatRequest,
  responseHandlers: [{
    triggerAction: TABLE_EVENT.RESERVE_SEAT,
    processMethod: processReserveSeat
  }]
}
