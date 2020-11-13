import { TableConnector } from '../../connector'

function getTableJoinInfo(this: TableConnector, response) {
  const data: any = {}

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.isSeated = true
    data.ritCheckBox = this.parseBool(response.ritCheckBox)
  }

  return data
}

function getUserJoinData(this: TableConnector, response) {
  const data: any = {}

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.caption = 'WaitForBB' // FIXME: 'WaitForBB' caption only for cash games not for tournaments.
    data.balance = this.parseInt(response.tempBetBalance)
    data.userName = this.parseString(response.userName)
    data.playerId = this.parseInt(response.userId)
    data.avatarId = this.parseInt(response.avatarNumber)
    data.level = this.parseString(response.tierLevelName)
    data.cards = null
  }

  return data
}

function stateChangeHandler(this: TableConnector, response) {
  const data: any = {}

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.status = 0
  }

  return data
}

function getPostBlindStatus(this: TableConnector, response) {
  const data: any = {}

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.postBlindStatus = 1
  }

  return data
}

function processUserJoinGame(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.userJoindetails = getUserJoinData.call(this, response)
    data.userState = stateChangeHandler.call(this, response)

    data.joinedTableDetails = getTableJoinInfo.call(this, response)
    data.postBlindStatus = getPostBlindStatus.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-user-join-game', data)

  // this.fireEvent(`${eventType}-user-join-game`, getUserJoinData.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, stateChangeHandler.call(this, response))
  //
  // if (!isAutoResponse) {
  //   this.fireEvent(`${eventType}-joined-table-info`, getTableJoinInfo.call(this, response))
  //   this.fireEvent(`${eventType}-post-blind-status`, getPostBlindStatus.call(this, response))
  // }
}

function processAutoUserJoinGame(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.userJoindetails = getUserJoinData.call(this, response)
    data.userState = stateChangeHandler.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-user-join-game', data)

  // this.fireEvent(`${eventType}-user-join-game`, getUserJoinData.call(this, response))
  // this.fireEvent(`${eventType}-player-state-change`, stateChangeHandler.call(this, response))
  //
  // if (!isAutoResponse) {
  //   this.fireEvent(`${eventType}-joined-table-info`, getTableJoinInfo.call(this, response))
  //   this.fireEvent(`${eventType}-post-blind-status`, getPostBlindStatus.call(this, response))
  // }
}

async function joinGame(this: TableConnector, seatId, buyInAmount, autoBuyIn) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'JoinTableRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      tempBalance: buyInAmount,
      tableIndex: seatId,
      autoBuyin: autoBuyIn,
      sessionId: session.SESSION_ID,
    }
  )

  processUserJoinGame.call(this, response.classObj, false)
}

export default {
  requestMethod: joinGame,
  responseHandlers: [{
    triggerAction: 'UserJoinActionResponse',
    processMethod: processAutoUserJoinGame
  }]
}
