import { TableConnector } from '../../connector'

function getTableJoinInfo(this: TableConnector, response) {
  if (response) {
    return {
      seatId: this.parseInt(response.tableIndex),
      isSeated: true,
      ritCheckBox: this.parseBool(response.ritCheckBox)
    }
  }

  return {}
}

function getUserJoinData(this: TableConnector, response) {
  if (response) {
    return {
      seatId: this.parseInt(response.tableIndex),
      caption: 'WaitForBB',
      balance: this.parseInt(response.tempBetBalance),
      userName: this.parseString(response.userName),
      playerId: this.parseInt(response.userId),
      avatarId: this.parseInt(response.avatarNumber),
      level: this.parseString(response.tierLevelName),
      cards: null
    }
  }

  return {}
}

function stateChangeHandler(this: TableConnector, response) {
  if (response) {
    return { seatId: this.parseInt(response.tableIndex), status: 0 }
  }

  return {}
}

function getPostBlindStatus(this: TableConnector, response) {
  if (response) {
    return { seatId: this.parseInt(response.tableIndex), postBlindStatus: 1 }
  }

  return {}
}

function processUserJoinGame(this: TableConnector, response, isAutoResponse) {
  const eventType = isAutoResponse ? 'auto' : 'game'
  this.emit(`${eventType}-user-join-game`, getUserJoinData.call(this, response.classObj))
  this.emit(`${eventType}-player-state-change`, stateChangeHandler.call(this, response.classObj))

  if (!isAutoResponse) {
    this.emit(`${eventType}-joined-table-info`, getTableJoinInfo.call(this, response.classObj))
    this.emit(`${eventType}-post-blind-status`, getPostBlindStatus.call(this, response.classObj))
  }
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
      sessionId: session.SESSION_ID
    }
  )

  processUserJoinGame.call(this, response, false)
}

export default {
  requestMethod: joinGame,
  responseHandlers: [{
    triggerAction: 'UserJoinActionResponse',
    processMethod: processUserJoinGame.bind(true)
  }]
}
