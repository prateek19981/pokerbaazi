import { TableConnector } from '../../connector'

function processWaitingList(this: TableConnector, response) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const data: any = {
    userPosition: -1,
    showCheckbox: false,
    joined: false,
    timestamp: 0
  }

  if (response) {
    data.userPosition = response.waitingListUserId.findIndex(item => this.parseInt(session.USER_ID))
    data.showCheckbox = this.parseBool(response.waitingListButton)
    data.joined = data.userPosition >= 0
    data.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent(`table-waiting-list`, data)
}

function processAutoWaitingList(this: TableConnector, response) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const data: any = {
    userPosition: -1,
    showCheckbox: false,
    joined: false,
    timestamp: 0
  }

  if (response) {
    data.userPosition = response.waitingListUserId.findIndex(item => this.parseInt(session.USER_ID))
    data.showCheckbox = this.parseBool(response.waitingListButton)
    data.joined = data.userPosition >= 0
    data.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent(`table-auto-waiting-list`, data)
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
      processMethod: processWaitingList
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
