import { TableConnector } from '../../connector'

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
  return { userSeatId: this.parseInt(data.tableIndex), status: data.status ? -2 : 1 }
}

function processWaitBBState(this: TableConnector, response) {
  this.emit('autoPostBB', getBlindState.call(this, response))
  this.emit('playerStateChange', getPlayerState.call(this, response))
}

async function setWaitForBigBlindState(this: TableConnector, status, seatId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'WaitBBStateRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      tableIndex: seatId,
      status: status ? 1 : 0,
      autoPostBBCheckBox: true,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'WaitBBStateResponse',
      processMethod: processWaitBBState,
    }]
  )

  return true
}

export default {
  requestMethod: setWaitForBigBlindState,
  responseHandlers: [{
    triggerAction: 'WaitBBStateResponse',
    processMethod: processWaitBBState,
  }]
}
