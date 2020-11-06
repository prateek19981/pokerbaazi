import { TableConnector } from '../../connector'

function getTableJoinInfo(this: TableConnector, response) {
  if (!response) return {}

  return {
    seatId: this.parseInt(response.tableIndex),
    isSeated: true,
    ritCheckBox: response.ritCheckBox,
  }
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

function stateChangeHandler(this: TableConnector, data) {
  if (!data) return {}
  return {
    seatId: this.parseInt(data.tableIndex),
    status: 0,
  }
}

function getPostBlindStatus(this: TableConnector, response) {
  if (!response) return null
  return {
    seatId: this.parseInt(response.tableIndex),
    postBlindStatus: 1,
  }
}

async function joinGame(this: TableConnector, seatId, buyInAmount, autoBuyIn) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'JoinTableRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      tempBalance: buyInAmount,
      tableIndex: seatId,
      autoBuyin: autoBuyIn,
      sessionId: session.SESSION_ID,
    }
  )

  const userJoinGame = getUserJoinData.call(this, response.classObj)
  const joinedTableInfo = getTableJoinInfo.call(this, response.classObj)
  const playerStateChange = stateChangeHandler.call(this, response.classObj)
  const postBlindStatus = getPostBlindStatus.call(this, response.classObj)

  // FIXME: Remove below events once integrated with poker-table-view model

  this.emit('userJoinGame', userJoinGame)
  this.emit('joinedTableInfo', joinedTableInfo)
  this.emit('playerStateChange', playerStateChange)
  this.emit('postBlindStatus', postBlindStatus)

  // return {
  //   userJoinGame,
  //   joinedTableInfo,
  //   playerStateChange,
  //   postBlindStatus
  // }

}

export default {
  requestMethod: joinGame,
  responseHandlers: [{
    triggerAction: 'UserJoinActionResponse',
    mobxEventName: 'userJoinGame',
    processMethod: getUserJoinData,
  }, {
    triggerAction: 'UserJoinActionResponse',
    mobxEventName: 'playerStateChange',
    processMethod: stateChangeHandler,
  }]
}
