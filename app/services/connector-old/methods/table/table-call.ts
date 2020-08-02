// TODO: Remove following when done:
// @ts-nocheck

import * as util from '../../utils/util-functions'

async function tableCallRequest(roomId) {
  const request = {
    type: 'CallRequest',
    classObj: {
      roomId: roomId,
      sessionId: this.session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from method', err)
      return err
    }
  })
}

export default {
  requestMethod: tableCallRequest,
  triggerAction: 'UserButtonActionResponse:Call',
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
