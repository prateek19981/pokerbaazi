import * as util from '../../utils/util-functions'

async function tableRaiseRequest(session, roomId) {
  const request = {
    type: 'RaiseRequest',
    classObj: {
      betAmount: 400,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from raiseRequest', err)
      return err
    }
  })
}

export default {
  requestMethod: tableRaiseRequest,
  triggerAction: 'UserButtonActionResponse:Raise',
  responseHandlers: [
    {
      processMethod: util.tableActionTotalPotResponseHandler,
      mobxEventName: 'totalPotInfo',
    },
    {
      processMethod: util.tableActionSeatResponseHandler,
      mobxEventName: 'seat',
    },
    {
      processMethod: util.tableActionAdvanceResponseHandler,
      mobxEventName: 'advancePlayerAction',
    },
    {
      processMethod: null,
      mobxEventName: 'stopSpinner',
    },
  ],
}
