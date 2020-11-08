import { TableConnector } from '../../connector'

function getWaitingList(this: TableConnector, response) {
  if (response) {
    return {
      waitingListUserIds: response.waitingListUserId.map(item => this.parseInt(item)),
      waitingListEnabled: this.parseBool(response.waitingListButton)
    }
  }

  return {
    waitingListUserIds: [],
    waitingListEnabled: false
  }
}

function processWaitingList(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-waiting-list`, getWaitingList.call(this, response))
}

async function joinWaitingList(this: TableConnector, gameType, add) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'WaitingListRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      add: add,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'WaitingListResponse',
      processMethod: processWaitingList.bind(false)
    }]
  )

  return true
}

export default {
  requestMethod: joinWaitingList,
  responseHandlers: [{
    triggerAction: 'WaitingListResponse',
    processMethod: processWaitingList.bind(true)
  }]
}
