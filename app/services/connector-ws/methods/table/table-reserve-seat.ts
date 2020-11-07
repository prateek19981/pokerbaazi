import { TableConnector } from '../../connector'

let requestedSeatId = -1

function getReservedSeatDetails(this: TableConnector, response) {
  const data: any = {
    isReserved: null,
    reserveSeatActionMessage: null,
    balance: -1,
    reserveTimer: 0,
    minBuyIn: -1,
    maxBuyIn: -1,
    reservedSeatId: -1,
    timestamp: 0
  }

  if (response && (response.tableIndex === requestedSeatId || response.calledFromWaitList)) {
    data.isReserved = !response.message
    data.reserveSeatActionMessage = this.parseString(response.message)
    data.balance = this.parseInt(response.balance)
    data.reserveTimer = response.message ? 0 : this.parseInt(response.reservedTimer)
    data.minBuyIn = this.parseInt(response.minBuyIn)
    data.maxBuyIn = this.parseInt(response.maxBuyIn)
    data.reservedSeatId = this.parseInt(response.tableIndex)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function getAutoPostBBDetails(this: TableConnector, response) {
  const data: any = {
    autoPostBB: null,
    showAutoPostBB: null,
    timestamp: 0
  }
  if (response) {
    data.autoPostBB = response.autoPostBB
    data.showAutoPostBB = response.autoPostBBButtonClicked
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function getPlayerState(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.status = 4
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processReserveSeatAction(this: TableConnector, response) {
  this.emit('reserveSeat', getReservedSeatDetails.call(this, response))
  this.emit('autoPostBigBlind', getAutoPostBBDetails.call(this, response))
  this.emit('playerStateChange', getPlayerState.call(this, response))
}

async function reserveSeat(this: TableConnector, seatId, reserve) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  requestedSeatId = seatId

  const response: any = await this.emitAsync(
    'ReservedRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      tableIndex: seatId,
      reserve: reserve,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'UserSeatActionResponse:reservedaction',
      processMethod: processReserveSeatAction,
    }]
  )
}
export default {
  requestMethod: reserveSeat,
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedaction',
    processMethod: processReserveSeatAction,
  }]
}
