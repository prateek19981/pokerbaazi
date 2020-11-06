import { TableConnector } from '../../connector'

async function leaveSeat(this: TableConnector, seatId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'StandRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      isButtonTrigger: 1,
      tableIndex: seatId,
      sessionId: session.SESSION_ID,
    }
  )

  return true

}

export function getUserLeaveSeatDetails(this: TableConnector, response) {
  if (!response) return {}

  return { seatId: this.parseInt(response.tableIndex) }
}

export default {
  requestMethod: leaveSeat,
  responseHandlers: [{
    triggerAction: 'UserStandActionResponse',
    mobxEventName: 'leaveSeat',
    processMethod: getUserLeaveSeatDetails,
  }]
}
