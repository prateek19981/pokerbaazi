import * as util from '../../utils/util-functions'

async function callRequest(session, roomId) {
  const request = {
    type: 'CallRequest',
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
  requestMethod: callRequest,
  triggerAction: 'UserButtonActionResponse:Call',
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
