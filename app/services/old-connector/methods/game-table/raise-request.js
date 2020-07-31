import * as util from '../../utils/util-functions'

async function raiseRequest(session, roomId) {
  const request = {
    type: 'RaiseRequest',
    classObj: {
      betAmount: 400,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from raiseRequest', err)
      return err
    }
  })
}

export default {
  requestMethod: raiseRequest,
  triggerAction: 'UserButtonActionResponse:Raise',
  responseHandlers: [
    {
      processMethod: util.actionTotalPotResponseHandler,
      mobxEventName: 'totalPotInfo',
    },
    {
      processMethod: util.actionSeatResponseHandler,
      mobxEventName: 'seat',
    },
    {
      processMethod: util.actionAdvanceResponseHandler,
      mobxEventName: 'advancePlayerAction',
    },
    {
      processMethod: null,
      mobxEventName: 'stopSpinner',
    },
  ],
}
