import { TableConnector } from '../../connector'

async function joinWaitingList(this: TableConnector, gameType, add) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'WaitingListRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      add: add,
      sessionId: session.SESSION_ID,
    }
  )

  return true
}

function getWaitingList(this: TableConnector, response) {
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
