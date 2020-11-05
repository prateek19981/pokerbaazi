import { TableConnector } from '../../connector'

async function joinWaitingList(this: TableConnector, roomId, gameType, add) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync
  (
    'WaitingListRequest', {
      add: add,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  return true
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
  responseHandlers: [{
    triggerAction: 'WaitingListResponse',
    mobxEventName: 'waitingList',
    processMethod: getWaitingList,
  }]
}
