import { RESPONSE_TIMEOUT, TableConnector } from '../../connector'

let requestedSeatId = -1
async function reserveSeat(this: TableConnector, roomId, seatId, gameType, reserve) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()
  requestedSeatId = seatId

  const request = {
    type: 'ReservedRequest',
    classObj: {
      tableIndex: seatId,
      reserve: reserve,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleReserveSeatDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('reserveSeat', handleReserveSeatDetails)

      reject(new Error('Reserve seat details not received!'))
    }, RESPONSE_TIMEOUT)

    this.once('reserveSeat', handleReserveSeatDetails)
  })
}

function getReservedSeatDetails(response) {
  if (!response || (response.tableIndex !== requestedSeatId && !response.calledFromWaitList)) {
    return {
      isReserved: null,
      reserveSeatActionMessage: null,
      balance: -1,
      reserveTimer: 0,
      minBuyIn: -1,
      maxBuyIn: -1,
      reservedSeatId: -1,
    }
  }

  return {
    isReserved: !response.message,
    reserveSeatActionMessage: response.message,
    balance: response.balance,
    reserveTimer: response.message ? 0 : response.reservedTimer,
    minBuyIn: response.minBuyIn,
    maxBuyIn: response.maxBuyIn,
    reservedSeatId: response.tableIndex,
  }
}

function getAutoPostBBDetails(response) {
  if (!response) {
    return {
      autoPostBB: null,
      showAutoPostBB: null,
    }
  }

  return {
    autoPostBB: response.autoPostBB,
    showAutoPostBB: response.autoPostBBButtonClicked,
  }
}

function getPlayerState(data) {
  return { seatId: data.tableIndex, status: 4 }
}

export default {
  requestMethod: reserveSeat,
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedaction',
    mobxEventName: 'reserveSeat',
    processMethod: getReservedSeatDetails,
  }, {
    triggerAction: 'UserSeatActionResponse:reservedaction',
    mobxEventName: 'autoPostBigBlind',
    processMethod: getAutoPostBBDetails,
  }, {
    triggerAction: 'UserSeatActionResponse:reservedaction',
    mobxEventName: 'playerStateChange',
    processMethod: getPlayerState,
  }]
}
