import { TableConnector } from '../../connector'

let peviousReserveSeatTimer = -1

// function getReservedSeatDetails(this: TableConnector, response: any) {
//   const lobbyConnector = this.getLobbyConnector()
//   const session = lobbyConnector.getSession()
//
//   const source = response.classObj
//   const result: any = { }
//
//   if (this.parseInt(source.userId) === session.USER_ID) {
//     result.reserveSeatMessage = this.parseString(source.message)
//     result.userStake = this.parseInt(source.balance)
//     result.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reservedTimer)
//     result.gameMinBuyIn = this.parseInt(source.minBuyIn)
//     result.gameMaxBuyIn = this.parseInt(source.maxBuyIn)
//     result.reservedSeatId = this.parseInt(source.tableIndex)
//     result.timestamp = this.parseInt(source.timestamp)
//   }
//
//   return result
// }

function processUserAutoReserveCancellation(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { seatId: null, state: null, timestamp: 0 }

  result.seatId = this.parseInt(source.tableIndex)
  result.state = 'none'
  result.timestamp = source.timestamp

  this.fireAnimationEvent('table-player-image-status', result)
  this.fireAnimationEvent('table-player-badge-status', result)
}

function processAutoReserveSeatAction(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result: any = { seatId: null, state: null, timestamp: 0 }
  const gameState: any = { }

  result.seatId = this.parseInt(source.tableIndex)
  result.status = 'Reserved'
  result.timestamp = source.timestamp

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.reserveSeatMessage = this.parseString(source.message)
    gameState.userStake = this.parseFloat(source.balance)
    gameState.gameMinBuyIn = this.parseFloat(source.minBuyIn)
    gameState.gameMaxBuyIn = this.parseFloat(source.maxBuyIn)
    gameState.reservedSeatId = this.parseInt(source.tableIndex)

    if (!source.calledFromWaitList) {
      gameState.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reservedTimer)
    }

    gameState.timestamp = this.parseInt(source.timestamp)

    // Data Events
    this.fireDataEvent('table-reserve-seat', gameState)
    if (!source.message) {
      // Animation Events
      this.fireAnimationEvent('table-player-image-status', result)
      this.fireAnimationEvent('table-player-badge-status', result)
    }

  } else {
    // Animation Events
    this.fireAnimationEvent('table-player-image-status', result)
    this.fireAnimationEvent('table-player-badge-status', result)
  }

}

function processAutoUserReservedTimerAction(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const gameState: any = { }

  if (source.calledFromWaitList && this.parseInt(source.userId) === session.USER_ID) {
    gameState.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reservedTimer)
    gameState.timestamp = source.timestamp

    if (gameState.reserveSeatTimer >= peviousReserveSeatTimer) {
      peviousReserveSeatTimer = gameState.reserveSeatTimer
      this.fireDataEvent('table-wait-list-reserve-seat', gameState)
    }
  }
}

async function reserveSeat(this: TableConnector, seatId, reserve) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'ReservedRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      tableIndex: seatId,
      reserve: reserve,
      sessionId: session.SESSION_ID,
    }
  )
}

export default {
  requestMethod: reserveSeat,
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedaction',
    processMethod: processAutoReserveSeatAction
  }, {
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    processMethod: processUserAutoReserveCancellation
  },
  {
    triggerAction: 'UserSeatActionResponse:reservedtimeraction',
    processMethod: processAutoUserReservedTimerAction
  }]
}
