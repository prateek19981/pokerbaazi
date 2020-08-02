// TODO: Remove following when done:
// @ts-nocheck

async function tableWaitingListRequest(session, roomId, add) {
  const request = {
    type: 'WaitingListRequest',
    classObj: {
      add: add,
      roomId: roomId,
      sessionId: session.sessionId,
      gameType: 1,
    },
  }

  await this.socket.emitAsync('request', request, (err, data) => {
    if (err) {
      console.error('Error from waitingListRequest', err)
      return err
    }
  })
}

function tableWaitingListResponseHandler(response) {
  if (!response) {
    return {
      userPosition: -1,
      userJoinedWaitingList: null,
      showJoinWaitListButton: null,
      waitListSize: -1,
    }
  }
  const res = {}
  try {
    res.userPosition = Number(response.waitListUsersPosition)
      ? Object.keys(response.waitListUsersPosition)[0]
      : null
    res.userJoinedWaitingList = response.waitingListButton
    res.showJoinWaitListButton = response.joinWaitListButton
    res.waitListSize = Object.keys(response.waitListUsersPosition).length
  } catch (e) {
    console.error('Error at waitingListResponseHandler', e)
  }
  return res
}

export default {
  requestMethod: tableWaitingListRequest,
  triggerAction: 'WaitingListResponse',
  responseHandlers: [
    {
      processMethod: tableWaitingListResponseHandler,
      mobxEventName: 'waitListStatus',
    },
  ],
}
