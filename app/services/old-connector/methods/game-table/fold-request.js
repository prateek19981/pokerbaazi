import * as util from '../../utils/util-functions'

async function foldRequest(session, roomId) {
  const request = {
    type: 'FoldRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }
  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
}

export default {
  requestMethod: foldRequest,
  triggerAction: 'UserButtonActionResponse:Fold',
  responseHandlers: [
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
