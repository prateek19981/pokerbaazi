import { TableConnector } from '../../connector'

async function setWaitForBigBlindState(this: TableConnector, roomId, tournamentId, serverId, status, tableIndex, isAutoPost, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'WaitBBStateRequest',
    classObj: {
      tableIndex: tableIndex,
      status: status ? 1 : 0,
      autoPostBBCheckBox: isAutoPost,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)

  return true
}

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
  return { seatId: data.tableIndex, status: data.status ? -2 : 1 }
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
