import { TableConnector } from '../../connector'

async function tableAutoPostBBRState(
  this: TableConnector,
  roomId,
  tournamentId,
  serverId,
  status,
  tableIndex,
  isAutoPost,
  gameType,
) {
  const request = {
    type: 'WaitBBStateRequest',
    classObj: {
      tableIndex: tableIndex,
      status: status,
      autoPostBBCheckBox: isAutoPost,
      roomId: roomId,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at tableAutoPostBBRState: ', err)
    return err
  }
}

function tableWaitBBStateResponseHandler(response) {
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
    console.error('Error at waitBBStateResponseHandler', err)
    return err
  }
  return res
}

export default {
  requestMethod: tableAutoPostBBRState,
  triggerAction: 'WaitBBStateResponse',
  responseHandlers: [
    {
      processMethod: tableWaitBBStateResponseHandler,
      mobxEventName: 'autoPostBB',
    },
  ],
}
