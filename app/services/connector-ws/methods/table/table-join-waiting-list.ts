import { TableConnector } from '../../connector'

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

function processWaitingList(this: TableConnector, response) {
  this.emit('waitingList', getWaitingList(response))
}

async function joinWaitingList(this: TableConnector, roomId, gameType, add) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'WaitingListRequest', {
      add: add,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    }, [{
      triggerAction: 'WaitingListResponse',
      processMethod: processWaitingList,
    }]
  )
}

export default {
  requestMethod: joinWaitingList,
  responseHandlers: [{
    triggerAction: 'WaitingListResponse',
    processMethod: processWaitingList,
  }]
}
