import { TableConnector } from '../../connector'

let peviousReserveSeatTimer = -1
let pendingGameState = null

function processUserAutoReserveCancellation(this: TableConnector, response: any) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result = { seatId: null, status: null, timestamp: 0 }

  if (session.USER_ID !== this.parseInt(source.userId)) {

    result.seatId = this.parseInt(source.tableIndex)
    result.status = 'none'
    result.timestamp = source.timestamp

    this.fireAnimationEvent('table-player-status', result)
  }

}

function processAutoReserveSeatAction(this: TableConnector, response: any) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result = { seatId: null, gameHandId: null, status: null, timestamp: 0 }
  const gameState: any = { }
  const buyInState: any = { }

  buyInState.timestamp = null

  // tableIndex come as -1 when user tries to join waiting list
  // but don't have any balance or stake is restricted by user for which errorCode is 103
  result.seatId = source.tableIndex === -1 && (source.insufficientFund !== null || source.header === 103) ? 0 : this.parseInt(source.tableIndex)
  result.status = 'reserved'
  result.gameHandId = this.parseInt(source.playGroupId)
  result.timestamp = source.timestamp

  if (this.parseInt(source.userId) === session.USER_ID) {
    gameState.reserveSeatMessage = this.parseString(source.message)
    gameState.userStake = this.parseFloat(source.balance)
    gameState.gameMinBuyIn = this.parseFloat(source.minBuyIn)
    gameState.gameMaxBuyIn = this.parseFloat(source.maxBuyIn)
    // Same case as seatId
    gameState.reservedSeatId = source.tableIndex === -1 && (source.insufficientFund !== null || source.header === 103) ? 0 : this.parseInt(source.tableIndex)
    gameState.messageCode = this.parseInt(source.header)
    buyInState.messageCode = this.parseInt(source.header)

    if (!source.calledFromWaitList) {
      gameState.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reservedTimer)
    }

    gameState.timestamp = source.timestamp

    if (!source.calledFromWaitList) {
      // Data Event
      this.fireDataEvent('table-reserve-seat', gameState)
    } else if (pendingGameState?.reserveSeatTimer || (source.tableIndex === -1 && (source.insufficientFund !== null || source.header === 103))) {

      gameState.reserveSeatTimer = pendingGameState?.reserveSeatTimer ?? 0

      this.fireDataEvent('table-reserve-seat', gameState)

      this.fireAnimationEvent('table-buy-in-open', buyInState)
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

function processAutoUserReservedTimerAction(this: TableConnector, response: any) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const gameState: any = { }
  const hideState: any = { }

  hideState.timestamp = null

  if (source.calledFromWaitList && this.parseInt(source.userId) === session.USER_ID) {
    gameState.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reservedTimer)
    gameState.timestamp = source.timestamp

    if (gameState.reserveSeatTimer >= peviousReserveSeatTimer) {
      peviousReserveSeatTimer = gameState.reserveSeatTimer

      if (pendingGameState && (pendingGameState.reservedSeatId >= 0)) {

        gameState.reserveSeatMessage = pendingGameState.reserveSeatMessage
        gameState.userStake = pendingGameState.userStake
        gameState.gameMinBuyIn = pendingGameState.gameMinBuyIn
        gameState.gameMaxBuyIn = pendingGameState.gameMaxBuyIn
        gameState.reservedSeatId = pendingGameState.reservedSeatId

        this.fireDataEvent('table-wait-list-reserve-seat', gameState)

        this.fireAnimationEvent('table-buy-in-open', hideState)

        pendingGameState = null

      } else {
        pendingGameState = gameState
      }

    }
  }

}

async function reserveSeat(this: TableConnector, seatId: number, reserve: boolean) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'ReservedRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      tableIndex: seatId,
      reserve,
      sessionId: session.SESSION_ID,
    }, [reserve ? {
      triggerAction: 'UserSeatActionResponse:reservedaction',
      processMethod: processAutoReserveSeatAction,
      canFail: true
    } : {
      triggerAction: 'UserSeatActionResponse:reservedcancelaction',
      processMethod: processUserAutoReserveCancellation,
      canFail: true // This can fail when our buy in modal sends this request while closing and in that time the buy in timer expires at backend
    }]
  )

  return reserve
    ? response['UserSeatActionResponse:reservedaction']
    : response['UserSeatActionResponse:reservedcancelaction']
}

export default {
  requestMethod: reserveSeat,
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedaction',
    processMethod: processAutoReserveSeatAction
  }, {
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    processMethod: processUserAutoReserveCancellation
  }, {
    triggerAction: 'UserSeatActionResponse:reservedtimeraction',
    processMethod: processAutoUserReservedTimerAction
  }]
}
