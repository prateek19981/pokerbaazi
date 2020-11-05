import { TableConnector } from '../../connector'

async function leaveSeat(this: TableConnector, roomId, seatId, isButtonTriggered, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync
  (
    'StandRequest', {
      tableIndex: seatId,
      isButtonTrigger: isButtonTriggered,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  return true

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
