async function tableAutoPostBBRStateRequest(
  session,
  roomId,
  tournamentId,
  serverId,
  status,
  tableIndex,
  isAutoPost,
) {
  const request = {
    type: 'WaitBBStateRequest',
    classObj: {
      tableIndex: tableIndex,
      status: status,
      autoPostBBCheckBox: isAutoPost,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from autoPostBBRStateRequest', err)
      return err
    }
  })
}

function tableWaitBBStateResponseHandler(response) {
  if (!response) {
    return {
      autoPostBB: null,
      showAutoPostBB: null,
    }
  }
  const res = {}
  try {
    res.autoPostBB = response.status === 1
    res.showAutoPostBB = response.gameResponse
  } catch (e) {
    console.error('Error at waitBBStateResponseHandler', e)
  }
  return res
}

export default {
  requestMethod: tableAutoPostBBRStateRequest,
  triggerAction: 'WaitBBStateResponse',
  responseHandlers: [
    {
      processMethod: tableWaitBBStateResponseHandler,
      mobxEventName: 'autoPostBB',
    },
  ],
}
