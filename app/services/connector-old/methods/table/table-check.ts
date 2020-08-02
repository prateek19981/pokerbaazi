// TODO: Remove following when done:
// @ts-nocheck

import * as util from '../../utils/util-functions'

async function tableCheckRequest(session, roomId) {
  const request = {
    type: 'CheckRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request)
}

export default {
  requestMethod: tableCheckRequest,
  triggerAction: 'UserButtonActionResponse:Check',
  responseHandlers: [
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
