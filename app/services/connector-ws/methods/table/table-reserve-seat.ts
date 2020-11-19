import { TableConnector } from '../../connector'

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
  result.state = 'cancel'
  result.timestamp = source.timestamp

  this.fireEvent('table-reserved-seat', result)
}

function processAutoReserveSeatAction(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result: any = { seatId: null, state: null, timestamp: 0 }

  if (this.parseInt(source.userId) === session.USER_ID) {
    result.reserveSeatMessage = this.parseString(source.message)
    result.userStake = this.parseInt(source.balance)
    result.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reservedTimer)
    result.gameMinBuyIn = this.parseInt(source.minBuyIn)
    result.gameMaxBuyIn = this.parseInt(source.maxBuyIn)
    result.reservedSeatId = this.parseInt(source.tableIndex)
    result.timestamp = this.parseInt(source.timestamp)
  }

  result.seatId = this.parseInt(source.tableIndex)
  result.state = 'Reserved'
  result.timestamp = source.timestamp
  // console.log('result', JSON.stringify(result), JSON.stringify(source))
  this.fireEvent('table-reserve-seat', result)
}

// function processAutoUserReservedTimerAction(this: TableConnector, response: any) {
//   const source = response.classObj
//   const result: any = { }
//
//   if (source.calledFromWaitList) {
//     result.reserveSeatMessage = this.parseString(source.message)
//     result.userStake = this.parseInt(source.balance)
//     result.reserveSeatTimer = this.parseString(source.message) ? 0 : this.parseInt(source.reservedTimer)
//     if (source.minBuyIn) { result.gameMinBuyIn = this.parseInt(source.minBuyIn) }
//     if (source.maxBuyIn) { result.gameMaxBuyIn = this.parseInt(source.maxBuyIn) }
//     result.reservedSeatId = this.parseInt(source.tableIndex)
//     result.timestamp = this.parseInt(source.timestamp)
//
//     if (result.reserveSeatTimer >= peviousReserveSeatTimer) {
//       peviousReserveSeatTimer = result.reserveSeatTimer
//       this.fireEvent('table-reserve-seat-timer', result)
//     }
//   }
// }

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

  // return getReservedSeatDetails.call(this, response)
}

export default {
  requestMethod: reserveSeat,
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedaction',
    processMethod: processAutoReserveSeatAction
  }, {
    triggerAction: 'UserSeatActionResponse:reservedcancelaction',
    processMethod: processUserAutoReserveCancellation
  }]
  // {
  //   triggerAction: 'UserSeatActionResponse:reservedtimeraction',
  //   processMethod: processAutoUserReservedTimerAction
  // }
}
