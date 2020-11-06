import { TableConnector } from '../../connector'

function getTableJoinInfo(this: TableConnector, response) {
  if (response) {
    return {
      seatId: this.parseInt(response.tableIndex),
      isSeated: true,
      ritCheckBox: response.ritCheckBox,
    }
  }

  return {}
}

function getUserJoinData(this: TableConnector, data) {
  if (!data) return {}

  return {
    seatId: this.parseInt(data.tableIndex),
    caption: 'WaitForBB',
    balance: this.parseInt(data.tempBetBalance),
    userName: this.parseString(data.userName),
    playerId: this.parseInt(data.userId),
    avatarId: this.parseInt(data.avatarNumber),
    level: this.parseString(data.tierLevelName),
    cards: null,
  }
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

function processUserJoinGame(this: TableConnector, response) {
  this.emit('userJoinGame', getUserJoinData.call(this, response.classObj))
  this.emit('joinedTableInfo', getTableJoinInfo.call(this, response.classObj))
  this.emit('playerStateChange', stateChangeHandler.call(this, response.classObj))
  this.emit('postBlindStatus', getPostBlindStatus.call(this, response.classObj))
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

  processUserJoinGame.call(this, response)
}

export default {
  requestMethod: joinGame,
  responseHandlers: [{
    triggerAction: 'UserJoinActionResponse',
    processMethod: processUserJoinGame,
  }]
}
