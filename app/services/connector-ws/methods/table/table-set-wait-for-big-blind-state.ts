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
      status: status ? 1 : 0,
      autoPostBBCheckBox: isAutoPost,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

function getBlindState(response) {
  if (!response) return {}

  return {
    autoPostBB: response.status === 1,
    showAutoPostBB: response.gameResponse,
  }
}

function getPlayerState(data) {
  //  status = -2 because it will result in no badge on UI. Need to do this because server send us unnecessary WaitBBStateResponse response
  return { seatId: data.tableIndex, status: data.status ? -2 : 1 }
}

export default {
  requestMethod: setWaitForBigBlindState,
  triggerAction: 'WaitBBStateResponse',
  responseHandlers: [
    {
      processMethod: getBlindState,
      mobxEventName: 'autoPostBB',
    },
    {
      processMethod: getPlayerState,
      mobxEventName: 'playerStateChange',
    },
  ],
}
