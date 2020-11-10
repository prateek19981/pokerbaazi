import { TableConnector } from '../../connector'

// FIXME: Shouldn't this live in utils?
function getWaitingList(this: TableConnector, response) {
  const data: any = {
    waitingListUserIds: [],
    waitingListEnabled: false,
    timestamp: 0
  }

  if (response) {
    data.waitingListUserIds = response.waitingListUserId.map(item => this.parseInt(item))
    data.waitingListEnabled = this.parseBool(response.waitingListButton)
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processWaitingList(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'table-auto' : 'table'
  this.fireEvent(`${eventType}-waiting-list`, getWaitingList.call(this, response))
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
      processMethod: processWaitingList,
    }]
  )
}

export default {
  requestMethod: joinWaitingList,
  responseHandlers: [{
    triggerAction: 'WaitingListResponse',
    processMethod: processWaitingList
  }]
}
