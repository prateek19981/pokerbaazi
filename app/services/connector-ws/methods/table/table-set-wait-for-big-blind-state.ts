import { TableConnector } from '../../connector'

function getBlindState(response) {
  if (!response) return {}

  return {
    autoPostBB: response.status === 1,
    showAutoPostBB: response.gameResponse,
  }
}

function getPlayerState(data) {
  // We set status = -2 because it will result in no badge on UI.
  // Need to do this because server send us unnecessary WaitBBStateResponse response
  return { userSeatId: data.tableIndex, status: data.status ? -2 : 1 }
}

function processWaitBBState(this: TableConnector, response) {
  this.emit('autoPostBB', getBlindState(response))
  this.emit('playerStateChange', getPlayerState(response))
}

async function setWaitForBigBlindState(this: TableConnector, roomId, tournamentId, serverId, status, tableIndex, isAutoPost, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'WaitBBStateRequest', {
      tableIndex: tableIndex,
      status: status ? 1 : 0,
      autoPostBBCheckBox: isAutoPost,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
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
