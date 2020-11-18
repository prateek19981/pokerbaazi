import { TableConnector } from '../../connector'

function processWaitingList(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const waitingListDetails: any = { }

  waitingListDetails.usersCount = source.waitingListUserId.length
  waitingListDetails.userPosition = source.waitingListUserId.findIndex(userId => session.USER_ID === this.parseInt(userId))
  waitingListDetails.showCheckbox = this.parseBool(source.waitingListButton)
  waitingListDetails.joined = waitingListDetails.userPosition >= 0

  const result = {
    waitingListDetails,
    timestamp: source.timestamp
  }
  this.fireEvent('table-game-state', result)
}

function processAutoWaitingList(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const waitingListDetails: any = { }

  waitingListDetails.usersCount = source.waitingListUserId.length
  waitingListDetails.userPosition = source.waitingListUserId.findIndex(userId => session.USER_ID === this.parseInt(userId))
  waitingListDetails.showCheckbox = this.parseBool(source.waitingListButton)
  waitingListDetails.joined = waitingListDetails.userPosition >= 0

  const result = {
    waitingListDetails,
    timestamp: source.timestamp
  }
  this.fireEvent('table-auto-game-state', result)
}

async function joinWaitingList(this: TableConnector, add) {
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
    processMethod: processAutoWaitingList
  }]
}
