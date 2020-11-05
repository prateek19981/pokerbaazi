import { RESPONSE_TIMEOUT, TableConnector } from '../../connector'

async function leaveSeat(this: TableConnector, roomId, seatId, isButtonTriggered, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'StandRequest',
    classObj: {
      tableIndex: seatId,
      isButtonTrigger: isButtonTriggered,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  return new Promise((resolve, reject) => {
    this._socket.emitAsync('request', request).catch()

    let timeout = null

    const handleUserLeaveSeatDetails = (data: any) => {
      clearTimeout(timeout)
      resolve(data)
    }

    timeout = setTimeout(() => {
      this.off('leaveSeat', handleUserLeaveSeatDetails)

      reject(new Error('User leave details not received!'))
    }, RESPONSE_TIMEOUT)

    this.once('leaveSeat', handleUserLeaveSeatDetails)
  })
}

export function getUserLeaveSeatDetails(response) {
  if (!response) return {}

  return { seatId: response.tableIndex }
}

export default {
  requestMethod: leaveSeat,
  responseHandlers: [{
    triggerAction: 'UserStandActionResponse',
    mobxEventName: 'leaveSeat',
    processMethod: getUserLeaveSeatDetails,
  }]
}
