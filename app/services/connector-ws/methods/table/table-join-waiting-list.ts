import { TableConnector } from '../../connector'

async function joinWaitingList(this: TableConnector, roomId, gameType, add) {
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

const getWaitingList = (response) => {
  if (!response) {
    return {
      waitingListUserIds: [],
      waitingListEnabled: false
    }
  }
  return {
    waitingListUserIds: response.waitingListUserId,
    waitingListEnabled: response.waitingListButton,
  }
}

export default {
  requestMethod: joinWaitingList,
  triggerAction: 'WaitingListResponse',
  responseHandlers: [
    {
      processMethod: getWaitingList,
      mobxEventName: 'waitListStatus',
    },
  ],
}
