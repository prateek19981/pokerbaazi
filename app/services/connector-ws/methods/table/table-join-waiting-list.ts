import { TableConnector } from '../../connector'

async function joinWaitingList(this: TableConnector, roomId, add, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'WaitingListRequest',
    classObj: {
      add: add,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  await this._socket.emitAsync('request', request)
}

function waitingListResponseHandler(response) {
  if (!response) {
    return {
      userPosition: -1,
      userJoinedWaitingList: null,
      showJoinWaitListButton: null,
      waitListSize: -1,
    }
  }

  return {
    userPosition: Number(response.waitListUsersPosition) ? Object.keys(response.waitListUsersPosition)[0] : null,
    userJoinedWaitingList: response.waitingListButton,
    showJoinWaitListButton: response.joinWaitListButton,
    waitListSize: Object.keys(response.waitListUsersPosition).length,
  }
}

export default {
  requestMethod: joinWaitingList,
  triggerAction: 'WaitingListResponse',
  responseHandlers: [
    {
      processMethod: waitingListResponseHandler,
      mobxEventName: 'waitListStatus',
    },
  ],
}
