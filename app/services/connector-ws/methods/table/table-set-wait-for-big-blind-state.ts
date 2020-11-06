import { TableConnector } from '../../connector'

async function setWaitForBigBlindState(this: TableConnector, status, seatId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'WaitBBStateRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      tableIndex: seatId,
      status: status ? 1 : 0,
      autoPostBBCheckBox: true,
      sessionId: session.SESSION_ID,
    }
  )

  return true
}

function getBlindState(this: TableConnector, response) {
  if (!response) return {}

  return {
    autoPostBB: response.status === 1,
    showAutoPostBB: response.gameResponse,
  }
}

function getPlayerState(this: TableConnector, data) {
  // We set status = -2 because it will result in no badge on UI.
  // Need to do this because server send us unnecessary WaitBBStateResponse response
  return { seatId: this.parseInt(data.tableIndex), status: data.status ? -2 : 1 }
}

export default {
  requestMethod: setWaitForBigBlindState,
  responseHandlers: [{
    triggerAction: 'WaitBBStateResponse',
    mobxEventName: 'autoPostBB',
    processMethod: getBlindState,
  }, {
    triggerAction: 'WaitBBStateResponse',
    mobxEventName: 'playerStateChange',
    processMethod: getPlayerState,
  }]
}
