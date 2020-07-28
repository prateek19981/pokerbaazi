async function autoPostBBRStateRequest(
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

  this.gameSockets[index].emit('request', request, (err, data) => {
    if (err) {
      console.error('Error from autoPostBBRStateRequest', err)
      return err
    }
  })
}

function waitBBStateResponseHandler(response) {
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
  requestMethod: autoPostBBRStateRequest,
  triggerAction: 'WaitBBStateResponse',
  responseHandlers: [
    {
      processMethod: waitBBStateResponseHandler,
      mobxEventName: 'autoPostBB',
    },
  ],
}
