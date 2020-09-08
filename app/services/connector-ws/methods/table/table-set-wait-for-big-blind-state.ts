import { TableConnector } from '../../connector'

async function setWaitForBigBlindState(
  this: TableConnector,
  roomId,
  tournamentId,
  serverId,
  status,
  tableIndex,
  isAutoPost,
  gameType,
) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'WaitBBStateRequest',
    classObj: {
      tableIndex: tableIndex,
      status: status,
      autoPostBBCheckBox: isAutoPost,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

function waitBBStateResponseHandler(response) {
  if (!response) {
    return {
      autoPostBB: null,
      showAutoPostBB: null,
    }
  }

  return {
    autoPostBB: response.status === 1,
    showAutoPostBB: response.gameResponse,
  }
}

function playerStateChangeHandler(data) {
  return { seatId: data.tableIndex, status: data.status }
}

export default {
  requestMethod: setWaitForBigBlindState,
  triggerAction: 'WaitBBStateResponse',
  responseHandlers: [
    {
      processMethod: waitBBStateResponseHandler,
      mobxEventName: 'autoPostBB',
    },
    {
      processMethod: playerStateChangeHandler,
      mobxEventName: 'playerStateChange',
    },
  ],
}
