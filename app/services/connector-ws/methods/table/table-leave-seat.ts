import { TableConnector } from '../../connector'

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

  await this._socket.emitAsync('request', request)
}

export function getUserLeaveSeatDetails(response) {
  if (!response) return {}

  return {
    seatId: response.tableIndex,
    isSeated: false,
    // isReserved: false,
  }
}

export default {
  requestMethod: leaveSeat,
  triggerAction: 'UserStandActionResponse',
  responseHandlers: [
    {
      processMethod: getUserLeaveSeatDetails,
      mobxEventName: 'leaveSeat',
    },
  ],
}
