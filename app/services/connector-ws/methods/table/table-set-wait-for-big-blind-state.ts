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

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at setWaitForBigBlindState: ', err)
    return err
  }
}

function waitBBStateResponseHandler(response) {
  if (!response) {
    return {
      autoPostBB: null,
      showAutoPostBB: null,
    }
  }
  const res: any = {}
  try {
    res.autoPostBB = response.status === 1
    res.showAutoPostBB = response.gameResponse
  } catch (err) {
    console.error('Error at waitBBStateResponseHandler: ', err)
    return err
  }
  return res
}

export default {
  requestMethod: setWaitForBigBlindState,
  triggerAction: 'WaitBBStateResponse',
  responseHandlers: [
    {
      processMethod: waitBBStateResponseHandler,
      mobxEventName: 'autoPostBB',
    },
  ],
}
